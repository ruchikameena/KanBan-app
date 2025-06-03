import { useState } from "react";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const userCred = await signInWithEmailAndPassword(auth, email, password);
            const user = userCred.user;

            // ✅ Block unverified users
            if (!user.emailVerified) {
                alert("❌ Please verify your email before logging in.");
                await signOut(auth);
                return;
            }

            // ✅ Get role from Firestore
            const userDoc = await getDoc(doc(db, "users", user.uid));
            const role = userDoc.data()?.role;

            if (!role) {
                alert("⚠️ Role not found in database. Contact admin.");
                await signOut(auth);
                return;
            }

            // ✅ Save to localStorage
            localStorage.setItem("role", role);
            localStorage.setItem("email", user.email);

            // ✅ Redirect to Home/Dashboard
            navigate("/home");

        } catch (err) {
            const cleanMessage = err.message.replace("Firebase:", "").split(" (auth/")[0];
            setError("❌ " + cleanMessage.trim());
        }
    };

    return (
        <div style={{ padding: "2rem" }}>
            <h2>Login</h2>
            <form
                onSubmit={handleLogin}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    maxWidth: '300px',
                    margin: 'auto'
                }}
            >
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
