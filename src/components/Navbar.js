import React from 'react';
import { auth } from '../firebase/config';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/login');
    };

    return (
        <nav>
            <h3>Kanban Board</h3>
            <button onClick={handleLogout}>Logout</button>
        </nav>
    );
};

export default Navbar;
