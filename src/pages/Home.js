import React, { useEffect, useState } from 'react';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { showRestrictedPopup } from '../helpers/roleUtils';

const Home = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const user = auth.currentUser;

        if (!user) {
            navigate('/'); // Not logged in → go to landing/login
        } else if (!user.emailVerified) {
            alert('Please verify your email to access the dashboard.');
            navigate('/');
        } else {
            const storedRole = localStorage.getItem('role');
            setRole(storedRole);
            setLoading(false);
        }
    }, [navigate]);

    const handleDelete = () => {
        if (showRestrictedPopup(role)) return;
        alert("🗑 Task Deleted (Admin Only Function)");
    };

    const handleAddColumn = () => {
        if (showRestrictedPopup(role)) return;
        alert("🆕 Column Added (Admin Only Function)");
    };

    if (loading) return <p>Loading dashboard...</p>;

    return (
        <div style={{ padding: '20px' }}>
            <h2>Welcome to the Kanban Board</h2>
            <p>Your Role: <strong>{role}</strong></p>

            <button
                onClick={handleAddColumn}
                disabled={role !== 'admin'}
                style={{
                    opacity: role !== 'admin' ? 0.5 : 1,
                    cursor: role !== 'admin' ? 'not-allowed' : 'pointer',
                    marginRight: '10px'
                }}
            >
                + Add Column
            </button>

            <button
                onClick={handleDelete}
                disabled={role !== 'admin'}
                style={{
                    opacity: role !== 'admin' ? 0.5 : 1,
                    cursor: role !== 'admin' ? 'not-allowed' : 'pointer'
                }}
            >
                🗑 Delete Task
            </button>
        </div>
    );
};

export default Home;
