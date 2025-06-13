import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import {  signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setIsLoggedIn(!!user);
        });
        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try{
            await signOut(auth);
            localStorage.clear();
            window.location.href='/';
        } catch(err){
            alert("Logout failed: " + err.message);
        }
    };

    return (
        <nav className="navbar">
            <h1 className="app_name" onClick={() => isLoggedIn && navigate("/home")} style={{cursor: isLoggedIn ? "pointer" : "default"}}>Kanban Board</h1>
            <div className="menu">
                <button className="menu_toggle" onClick={()=> setMenuOpen(!menuOpen)}>menu</button>
                {menuOpen && (
                    <div className="dropdown">
                        <button onClick={()=>alert("Theme settings coming soon")}>Theme Settings</button>
                        {isLoggedIn && (
                            <>
                                <button onClick={() => alert("Profile page coming soon")}>Profile</button>
                                <button onClick={handleLogout}>Logout</button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
