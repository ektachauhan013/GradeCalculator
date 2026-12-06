import Navbar from './navbar'
import { useLocation, useNavigate } from 'react-router-dom';

function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function handleSGPA() {
        navigate("/sgpa-calculator");
    }
    function handleCGPA() {
        navigate("/cgpa-calculator");
    }

    return (
        <>
            <Navbar name={name} />
            <div>
                <h1>GradeMate</h1>
                <p>Your One-Stop Destination to Calculate Grades, SGPA & CGPA with Ease</p>
                <div>
                    <button onClick={handleSGPA}>Calculate SGPA</button>
                    <button onClick={handleCGPA}>Calculate CGPA</button>
                </div>
            </div>

        </>
    );
}

export default Dashboard;