import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from "firebase/auth";
import './Register.css';

const Register = ({ onRegistered }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [displayName, setDisplayName] = useState("");
    const [role, setRole] = useState("user");  // default role user
    const [error, setError] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        const auth = getAuth();

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Update display name
            if (displayName) {
                await updateProfile(user, { displayName });
            }

            // Save role & email in localStorage
            localStorage.setItem("role", role);
            localStorage.setItem("email", email);
            localStorage.setItem("displayName",displayName);

            // Send verification email
            await fetch("http://localhost:5000/send-verification-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, displayName }),
            });
            alert("Custom verification email sent!");
              

            onRegistered();

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <form onSubmit={handleRegister} className="register_form">
            <div className="register_form_content">
                <h1 className="register_heading">Register</h1>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <input
                    type="text"
                    placeholder="Display Name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    required className="register_input"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required className="register_input"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required className="register_input"
                />

                <select value={role} onChange={(e) => setRole(e.target.value)} required className="register_select">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>

                <button type="submit" className="register_btn">Register</button>
            </div>
        </form>
    );
};

export default Register;
