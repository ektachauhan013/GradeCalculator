import {useState} from 'react';
import CGPAinput from './cgpainput';

function cgpa () {
    const [semester, setSemester] = useState({});

    function onDelete() {

    }

    function handleClick() {

    }

    return (
        <>
            <div>
                <div>Semester</div>
                <div>SGPA</div>
                <div>Total Credits</div>
            </div>
            <CGPAinput onDelete={onDelete}/>
            <button onClick={handleClick}>Calculate CGPA</button>
            <div>CGPA : {cgpa}</div>
        </>
    );
}

export default cgpa;