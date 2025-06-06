import React, { useState } from "react";
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Modal state
    const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
    const [resetEmail, setResetEmail] = useState("");
    const [resetMessage, setResetMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        const auth = getAuth();

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const storedRole = localStorage.getItem("role") || "user";
            localStorage.setItem("email", email);
            localStorage.setItem("role", storedRole);

            onLogin();

        } catch (err) {
            setError(err.message);
        }
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        const auth = getAuth();

        try {
            await sendPasswordResetEmail(auth, resetEmail);
            setResetMessage("Password reset link sent! Check your email.");
            setResetEmail("");
        } catch (err) {
            setResetMessage(`Error: ${err.message}`);
        }
    };

    return (
        <>
            <form onSubmit={handleLogin} style={{ maxWidth: "400px", margin: "0 auto" }}>
                <h2>Login</h2>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ display: "block", marginBottom: "10px", width: "100%", padding: "8px" }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ display: "block", marginBottom: "10px", width: "100%", padding: "8px" }}
                />
                <button type="submit" style={{ padding: "10px 20px" }}>Login</button>
                <div style={{ marginTop: "10px" }}>
                    <button
                        type="button"
                        onClick={() => setShowForgotPasswordModal(true)}
                        style={{
                            background: "none",
                            color: "blue",
                            textDecoration: "underline",
                            border: "none",
                            cursor: "pointer",
                            padding: "0"
                        }}
                    >
                        Forgot Password?
                    </button>
                </div>
            </form>

            {/* Forgot Password Modal */}
            {showForgotPasswordModal && (
                <div
                    style={{
                        position: "fixed",
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: "rgba(0,0,0,0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000
                    }}
                >
                    <div
                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "8px",
                            width: "300px"
                        }}
                    >
                        <h3>Reset Password</h3>
                        <form onSubmit={handleForgotPassword}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={resetEmail}
                                onChange={(e) => setResetEmail(e.target.value)}
                                required
                                style={{ display: "block", marginBottom: "10px", width: "100%", padding: "8px" }}
                            />
                            <button type="submit" style={{ padding: "8px 16px" }}>Send Reset Link</button>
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
                        <br />
                        <button
                            onClick={() => {
                                setShowForgotPasswordModal(false);
                                setResetMessage("");
                            }}
                            style={{
                                padding: "6px 12px",
                                background: "#ccc",
                                border: "none",
                                cursor: "pointer"
                            }}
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
