import React from 'react';

const Home = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    console.log("Fetched role:",user?.role);

    return (
        <div>
            <h2>This is Dashboard</h2>
            {user ? (
                <div>
                    <p><strong>Name:</strong> {user.displayName}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                    <hr />
                    <h3>Features:</h3>
                    <ul>
                        <li>view profile</li>
                        <li>general content</li>
                        {user.role === "admin" && (
                            <>
                                <li>manage user</li>
                                <li>admin reports</li>
                            </>
                        )}
                    </ul>
                </div>
            ) : (
                <p>No user data found. Please register or login first.</p>
            )}
        </div>
    );
};

export default Home;
