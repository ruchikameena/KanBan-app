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
                        <p>
                            New here?{" "}
                            <button className="landing_link_btn"
                                onClick={() => setShowLogin(false)}
                            >
                                Register
                            </button>
                        </p>
                    </>
                ) : (
                    <>
                        <Register onRegistered={() => setShowLogin(true)} />
                        <p>
                            Already registered?{" "}
                            <button className="landing_link_btn"
                                onClick={() => setShowLogin(true)}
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
