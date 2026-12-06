import { FaUserCircle } from 'react-icons/fa';

function Navbar({name}) {
    return (
        <>
            <div>
                <img src="/favicon" alt="Logo" />
                <div>GRADEMATE</div>
            </div>
            <div>
                <div>SGPA Calculator</div>
                <div>CGPA Calculator</div>
            </div>
            <div>
                <FaUserCircle size={22} />
                <div>{name}</div>
            </div>
        </>
    );
}

export default Navbar;