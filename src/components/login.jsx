import {useState} from 'react'
import { useNavigate } from 'react-router-dom';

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

        <>
            <div>
                <h1>GradeMate</h1>
                <p>Know Your Grades. Calculate Your CGPA</p>
                <img src="./favicon.png" alt="GradeMate Logo" />
            </div>

            <div>
                <h1>Welcome Back!</h1>
                <h3>Login to access your Grade Calculator</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor = "name">Name</label>
                    <input id="name" type = "text" value = {name} onChange= {handleName} placeholder = "Enter Your Name" required/>
                    <label htmlFor = "branch">Branch</label>
                    <input id="branch" type = "text" value = {branch} onChange = {handleBranch} placeholder = "Enter Your Branch" required/>
                    <p className='error'>{error}</p>
                    <button type="submit">login</button>
                </form>
                <p>Made exclusively for IGDTUW students · Following IGDTUW's grading system</p>
            </div>
        
        </>

    );
  }

export default Login;