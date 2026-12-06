import {useState} from 'react'
import Dashboard from './components/dashboard'

function Login() {
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
    setIsLoggedIn(true)
  }

  if (!isLoggedIn) {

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

  else {
    return (
        <>
            <Dashboard name={name} />
        </>
    );
  }

}

export default Login;