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
        <div style={{ display: "flex", height: "88.5vh" }}>
            <div className="Landing_main" >
                <h2 className="main_text_h2" style={{ borderBottom: '4px double #FF6500',marginBottom:'10px',boxShadow:'-10px -10px 20px black',borderRadius:'0 20px 20px 20px'}}>Welcome to Kanban Board</h2>
                <p className="main_text_p" style={{ borderTop: '4px double #FF6500', boxShadow: '10px 10px 20px black', borderRadius: '20px 20px 0 20px' }}>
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
