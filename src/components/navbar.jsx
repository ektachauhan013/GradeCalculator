import { FaUserCircle } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import '../componentsCSS/navbar.css';

function Navbar({name}) {
    const navigate = useNavigate();
    const location = useLocation();

    function handleSgpaClick () {
        navigate("/sgpa-calculator", { state: { name } });
    }

    function handleCgpaClick () {
        navigate("/cgpa-calculator", { state: { name } });
    }

    function handleHome () {
        navigate("/home", { state: { name } });
    }

    return (
        <nav className="navbar" aria-label="Primary">
            <div className="navbar-brand">
                <img className="navbar-logo" src="/favicon.png" alt="GradeMate Logo" />
                <button type="button" className="navbar-brand-btn" onClick={handleHome}>
                    GRADEMATE
                </button>
            </div>
            <div className="navbar-links">
                <button
                    type="button"
                    className={`navbar-link ${location.pathname === "/sgpa-calculator" ? "active" : ""}`}
                    onClick={handleSgpaClick}
                >
                    SGPA Calculator
                </button>
                <button
                    type="button"
                    className={`navbar-link ${location.pathname === "/cgpa-calculator" ? "active" : ""}`}
                    onClick={handleCgpaClick}
                >
                    CGPA Calculator
                </button>
            </div>
            <div className="navbar-user">
                <FaUserCircle className="navbar-user-icon" size={22} aria-hidden="true" />
                <span className="navbar-username">{name}</span>
            </div>
        </nav>
    );
}

export default Navbar;