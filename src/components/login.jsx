import {useState} from 'react'
import { useNavigate } from 'react-router-dom';
import '../componentsCSS/login.css';

function Login() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [branch, setBranch] = useState("");
    const [error, setError] = useState("");

    function handleName(event) {
        setName(event.target.value);
    }

    function handleBranch(event) {
        setBranch(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        const validName = name.trim();
        const validBranch = branch.trim();
        if (!validName || !validBranch) {
            setError("Please Enter valid Name and Branch!")
            return
        }

        setError("");
        console.log("Name : ", name);
        console.log("Branch : ", branch);
        navigate("/home", {
            state: {
                name: validName
            }
        });
    }

    return(

        <main className="login-page">
            <div className="login-card">
                <div className="login-hero">
                    <h1 className="login-brand">GradeMate</h1>
                    <p className="login-tagline">Know Your Grades. Calculate Your CGPA</p>
                    <img className="login-logo" src="/favicon.png" alt="GradeMate Logo" />
                </div>

                <div className="login-form-panel">
                    <h2 className="login-heading">Welcome Back!</h2>
                    <h3 className="login-subheading">Login to access your Grade Calculator</h3>
                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="login-field">
                            <label className="login-label" htmlFor = "name">Name</label>
                            <input className="login-input" id="name" type = "text" value = {name} onChange= {handleName} placeholder = "Enter Your Name" required/>
                        </div>
                        <div className="login-field">
                            <label className="login-label" htmlFor = "branch">Branch</label>
                            <input className="login-input" id="branch" type = "text" value = {branch} onChange = {handleBranch} placeholder = "Enter Your Branch" required/>
                        </div>
                        <p className='error'>{error}</p>
                        <button className="login-btn" type="submit">Login</button>
                    </form>
                    <p className="login-note">Made exclusively for IGDTUW students · Following IGDTUW's grading system</p>
                </div>
            </div>
        </main>

    );
  }

export default Login;