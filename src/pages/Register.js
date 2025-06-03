import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    onAuthStateChanged
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [selectedRole, setSelectedRole] = useState("member");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user && user.emailVerified) {
                navigate("/home");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    const validateInputs = () => {
        if (!email.includes("@") || !email.includes(".")) {
            return "❌ Invalid email format.";
        }

        if (password !== confirmPassword) {
            return "❌ Passwords do not match.";
        }

        if (
            !/^.*(?=.{8,})(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W]).*$/.test(password)
        ) {
            return "❌ Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
        }

        return null;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        const validationError = validateInputs();
        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            const userCred = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCred.user;

            await setDoc(doc(db, "users", user.uid), {
                email: user.email,
                role: selectedRole
            });

            await sendEmailVerification(user);
            alert("✅ Verification email sent. Please verify before logging in.");
            navigate("/"); // Send back to login component in landing page
        } catch (err) {
            const cleanMessage = err.message.replace("Firebase:", "").split(" (auth/")[0];
            setError("⚠️ " + cleanMessage.trim());
        }
    };

    return (
        <div style={{ padding: "2rem", maxWidth: "400px", margin: "auto" }}>
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                /><br /><br />
                <input
                    type="password"
                    placeholder="Enter strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                /><br /><br />
                <input
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                /><br /><br />
                <label>Select Role:</label><br />
                <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    required
                >
                    <option value="admin">Admin</option>
                    <option value="member">Team Member</option>
                </select><br /><br />

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;
