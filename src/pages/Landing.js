import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";

const Landing = () => {
    const [showLogin, setShowLogin] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);

    if (loggedIn) {
        return <Home />;
    }

    return (
        <div style={{ display: "flex", height: "100vh" }}>
            <div
                style={{
                    flex: 1,
                    background: "#eef",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                }}
            >
                <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>🌿 Welcome to Kanban Board</h2>
                <p style={{ maxWidth: "70%", textAlign: "center", color: "#333" }}>
                    Organize your team's workflow. Admins can manage tasks, members can collaborate!
                </p>
            </div>

            <div
                style={{ flex: 1, padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}
            >
                {showLogin ? (
                    <>
                        <Login onLogin={() => setLoggedIn(true)} />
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
                        <Register onRegistered={() => setShowLogin(true)} />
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
