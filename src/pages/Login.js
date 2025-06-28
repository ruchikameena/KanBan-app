import { useState } from "react";
import './Login.css';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const Login = ({ onLogin }) => {
    //for better state management while authentication
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
    const [resetEmail, setResetEmail] = useState("");
    const [resetMessage, setResetMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        const auth = getAuth();
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const stored = JSON.parse(localStorage.getItem("user")) || {};

            const updatedUser = {
                ...stored,
                email: user.email,
                displayName: user.displayName || stored.displayName || "",
            };

            localStorage.setItem("user",JSON.stringify(updatedUser));
            onLogin();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        const auth = getAuth();
        try {
            // const action_mail_code = {
            //     url: "http://localhost:5000/login",
            //     handleCodeInApp: true
            // };
            await fetch("http://localhost:5000/send-password-reset", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: resetEmail }),
            });
              
            
            setResetMessage("Password reset link sent! Check your email.");
            setResetEmail("");
        } catch (err) {
            setResetMessage(`Error: ${err.message}`);
        }
    };

    return (
        <>
            <form onSubmit={handleLogin} className="Login_form">
                <div className="login_form_content">
                    <h1 className="Login_heading">Login</h1>
                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="Login_input" />

                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="Login_input" />

                    <button type="button" onClick={() => setShowForgotPasswordModal(true)} className="Login_links"
                    > Forgot Password? </button>

                    <button type="submit" className="Login_btn">Login</button>
                </div>
            </form>
            {showForgotPasswordModal && (
                <div className="forgot_password">
                    <div className="forgot_password_main">

                        <h3>Reset Password</h3>

                        <form onSubmit={handleForgotPassword} style={{padding: "2px"}}>

                            <input type="email" placeholder="Enter your email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} required className="recovery_input"/>

                            <button type="submit" className="recovery_btn">Send Reset Link</button>

                        </form>
                        {resetMessage && (
                            <div
                                style={{
                                    marginTop: "10px",
                                    color: resetMessage.startsWith("Error") ? "red" : "green"
                                }}
                            >
                                {resetMessage}
                            </div>
                        )}
                        <p style={{fontStyle: "italic"}}>or</p>
                        <button
                            onClick={() => {
                                setShowForgotPasswordModal(false);
                                setResetMessage("");
                            }} className="close_btn"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Login;
