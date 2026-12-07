import {useState} from 'react';
import CGPAinput from './cgpainput';
import Result from './result';
import Navbar from './navbar'
import { IoMdAdd } from "react-icons/io";
import { useLocation } from 'react-router-dom';

function CGPA () {
    const [semesters, setSemesters] = useState([{id : "1" , semester : "", sgpa : "", credits : ""}]);
    const [cgpa, setCgpa] = useState(null);

    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function onDelete(id) {
        setSemesters(semesters.filter((semester) => semester.id !== id));
    }

    function onChange(id, field, value) {
        setSemesters(
            semesters.map((semester) => semester.id === id ?
            {...semesters, [field] : value} : semester
        ));
    }

    function addSemester() {
        setSemesters([
            ...semesters,
            {
                id : Date.now(),
                semester : "",
                sgpa : "",
                credits : ""
            }
        ]);
    }

    function handleSubmit() {
        let denominator = 0;
        let numerator = 0;

        semesters.forEach(semester => {
            denominator += semester.credits;
            numerator += semester.sgpa * semester.credits;
        });

        setCgpa(totalPoints/totalCredits);
    }

    return (
        <>
            <Navbar name={name} />
            <div>
                <div>Your CGPA</div>
                <div onClick={addSemester}><IoMdAdd size={22} /> Add Semester</div>
            </div>
            <div>
                <div>Semester</div>
                <div>SGPA</div>
                <div>Total Credits</div>
            </div>
            <CGPAinput onChange={onChange} onDelete={() => onDelete(id)}/>

            <button onClick={handleSubmit}>Calculate CGPA</button>
            {!cgpa && <Result display = "CGPA" result = {cgpa} />}
        </>
    );
}

export default CGPA;