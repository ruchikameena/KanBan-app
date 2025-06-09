import React, { useEffect, useState } from "react";
import { auth } from "../firebase"; // ✅ Make sure path is correct
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState("guest");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setIsLoggedIn(true);
                const storedRole = localStorage.getItem("role") || "guest";
                setRole(storedRole);
            } else {
                setIsLoggedIn(false);
                setRole("guest");
            }
        });

        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            localStorage.clear(); // Remove stored session info
            navigate("/");
        } catch (err) {
            alert("Logout failed: " + err.message);
        }
    };

    return (
        <nav>
            <h1 className="app_name" style={{ margin: 0, cursor: "pointer" }} onClick={() => navigate("/")}>
                Kanban Board
            </h1>

            <div>
                {isLoggedIn && role === "admin" && (
                    <button
                        onClick={() => alert("🛠 Admin Panel Coming Soon")}
                        style={{ marginRight: "10px", cursor: "pointer" }}
                    >
                        Admin Panel
                    </button>
                )}
                {isLoggedIn && (
                    <button onClick={handleLogout} style={{ cursor: "pointer" }}>
                        Logout
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
