import { FaUserCircle } from 'react-icons/fa';
import { useNavigate} from 'react-router-dom';

function Navbar({name}) {
    const navigate = useNavigate()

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
        <>
            <div>
                <img src="/favicon.png" alt="Logo" />
                <div onClick = {handleHome}>GRADEMATE</div>
            </div>
            <div>
                <div onClick={handleSgpaClick}>SGPA Calculator</div>
                <div onClick={handleCgpaClick}>CGPA Calculator</div>
            </div>
            <div>
                <FaUserCircle size={22} />
                <div>{name}</div>
            </div>
        </>
    );
}

export default Navbar;