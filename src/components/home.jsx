import Navbar from './navbar'
import { useLocation, useNavigate } from 'react-router-dom';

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
            <div>
                <h1>GradeMate</h1>
                <p>Your One-Stop Destination to Calculate Grades, SGPA & CGPA with Ease</p>
                <div>
                    <button onClick={handleSGPA}>SGPA Calculator</button>
                    <button onClick={handleCGPA}>CGPA Calculator</button>
                </div>
            </div>

        </>
    );
}

export default Home;