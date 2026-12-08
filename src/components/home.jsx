import Navbar from './navbar'
import { useLocation, useNavigate } from 'react-router-dom';
import '../componentsCSS/home.css';

function Home() {
    const navigate = useNavigate();
    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function handleSGPA() {
        navigate("/sgpa-calculator", { state: { name } });
    }
    function handleCGPA() {
        navigate("/cgpa-calculator", { state: { name } });
    }

    return (
        <>
            <Navbar name={name} />
            <main className="home-page">
                <div className="home-hero">
                    <h1 className="home-title">GradeMate</h1>
                    <p className="home-subtitle">Your One-Stop Destination to Calculate Grades, SGPA & CGPA with Ease</p>
                    <div className="home-actions">
                        <button type="button" className="home-btn home-btn-primary" onClick={handleSGPA}>SGPA Calculator</button>
                        <button type="button" className="home-btn home-btn-secondary" onClick={handleCGPA}>CGPA Calculator</button>
                    </div>
                </div>
            </main>

        </>
    );
}

export default Home;