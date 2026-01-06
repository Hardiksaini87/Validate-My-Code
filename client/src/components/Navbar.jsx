//client/src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import mainLogo from '../assets/CodePen.png';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <img
                src={mainLogo}
                alt="CodePen Logo"
                className="codepen-logo"
            />
        </nav>
    );
};

export default Navbar;
