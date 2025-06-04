import React, { useEffect, useState } from 'react';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);
    const [columns, setColumns] = useState(["To Do", "In Progress", "Done"]);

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
        if (role !== 'admin') {
            alert("Only Admins can delete tasks!");
            return;
        }
        if (columns.length > 0) {
            const updatedColumns = [...columns];
            updatedColumns.pop();
            setColumns(updatedColumns);
            alert("Last Column Deleted!");
        } else {
            alert("No columns left to delete!");
        }
    };

    const handleAddColumn = () => {
        if (role !== 'admin') {
            alert("Only Admins can add columns!");
            return;
        }
        const newColumnName = prompt("Enter new column name:");
        if (newColumnName) {
            setColumns([...columns, newColumnName]);
            alert(`Column "${newColumnName}" added!`);
        }
    };

    const handleRoleChange = (newRole) => {
        localStorage.setItem('role', newRole);
        setRole(newRole);
    };

    if (loading) return <p>Loading dashboard...</p>;

    return (
        <div style={{ padding: '20px' }}>
            <h2>Welcome to the Kanban Board</h2>
            <p>Your Role: <strong>{role}</strong></p>

            {/* Role Switcher for testing */}
            <div style={{ marginBottom: '10px' }}>
                <button onClick={() => handleRoleChange('admin')} style={{ marginRight: '5px' }}>
                    Switch to Admin
                </button>
                <button onClick={() => handleRoleChange('user')}>
                    Switch to User
                </button>
            </div>

            {/* Column List */}
            <div style={{ marginBottom: '10px' }}>
                <h3>Columns:</h3>
                <ul>
                    {columns.map((col, index) => (
                        <li key={index}>{col}</li>
                    ))}
                </ul>
            </div>

            {/* Admin Actions */}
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
                🗑 Delete Last Column
            </button>
        </div>
    );
};

export default Home;
