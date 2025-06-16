import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [themeMode, setThemeMode] = useState("system");

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setIsLoggedIn(!!user);
        });
        return () => unsubscribe();
    }, []);

    const getSystemTheme = () => {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    };

    useEffect(() => {
        const actualTheme = themeMode === "system" ? getSystemTheme() : themeMode;
        document.body.className = "";
        document.body.classList.add(actualTheme);
        localStorage.setItem("themeMode", themeMode);
    }, [themeMode]);

    useEffect(() => {
        if (themeMode === "system") {
            const media = window.matchMedia("(prefers-color-scheme: dark)");
            const listener = () => {
                const newSystemTheme = getSystemTheme();
                document.body.className = "";
                document.body.classList.add(newSystemTheme);
            };
            media.addEventListener("change", listener);
            return () => media.removeEventListener("change", listener);
        }
    }, [themeMode]);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            localStorage.clear();
            window.location.href = '/';
        } catch (err) {
            alert("Logout failed: " + err.message);
        }
    };

    return (
        <nav className="navbar">
            <h1 className="app_name" onClick={() => isLoggedIn && navigate("/home")} style={{ cursor: isLoggedIn ? "pointer" : "default" }}>Kanban Board</h1>
            {isLoggedIn && (
                <>
                    <div className="menu">
                        <button className="menu_toggle" onClick={() => setMenuOpen(!menuOpen)}>menu</button>
                        {menuOpen && (
                            <div className="dropdown">
                                <button disabled>Theme Settings</button>
                                <button onClick={() => setThemeMode("light")}>Light</button>
                                <button onClick={() => setThemeMode("dark")}>Dark</button>
                                <button onClick={() => setThemeMode("system")}>System</button>
                                <button onClick={() => alert("Profile page coming soon")}>Profile</button>
                                <button onClick={handleLogout}>Logout</button>
                            </div>
                        )}
                    </div>
                </>
            )}
        </nav>
    );
};

export default Navbar;
