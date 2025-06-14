import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
import './Landing.css';

const Landing = () => {
    const [showLogin, setShowLogin] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);

    if (loggedIn) {
        return <Home />;
    }

    return (
        <div className="landing_container">
            <div className="Landing_main" >
                <h2 className="landing_main_text_h2">Welcome to Kanban Board</h2>
                <p className="landing_main_text_p">
                    Organize your team's workflow. Admins can manage tasks, members can collaborate!
                </p>
            </div>

            <div className="Landing_side">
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
