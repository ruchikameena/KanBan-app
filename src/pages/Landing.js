import React, { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register";

const Landing = () => {
    const [showLogin, setShowLogin] = useState(true);

    // Automatically show login if user just registered
    useEffect(() => {
        const registered = localStorage.getItem("registered");
        if (registered) {
            setShowLogin(true);
            localStorage.removeItem("registered"); // clean up
        }
    }, []);

    const handleRegistered = () => {
        localStorage.setItem("registered", "true");
        setShowLogin(true);
    };

    return (
        <div style={{ display: "flex", height: "100vh" }}>
            {/* Left side visual */}
            <div
                style={{
                    flex: 1,
                    background: "#eef",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column"
                }}
            >
                <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>🌿 Welcome to Kanban Board</h2>
                <p style={{ maxWidth: "70%", textAlign: "center", color: "#333" }}>
                    Organize your team's workflow. Admins can manage tasks, members can collaborate!
                </p>
            </div>

            {/* Right side auth section */}
            <div style={{ flex: 1, padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {showLogin ? (
                    <>
                        <Login />
                        <p style={{ marginTop: "1rem" }}>
                            New here?{" "}
                            <button
                                onClick={() => setShowLogin(false)}
                                style={{ color: "blue", border: "none", background: "transparent", cursor: "pointer" }}
                            >
                                Register
                            </button>
                        </p>
                    </>
                ) : (
                    <>
                        <Register onRegistered={handleRegistered} />
                        <p style={{ marginTop: "1rem" }}>
                            Already registered?{" "}
                            <button
                                onClick={() => setShowLogin(true)}
                                style={{ color: "blue", border: "none", background: "transparent", cursor: "pointer" }}
                            >
                                Login
                            </button>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default Landing;
