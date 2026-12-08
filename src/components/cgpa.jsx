import {useState} from 'react';
import CGPAinput from './cgpainput';
import Result from './result';
import Navbar from './navbar'
import { IoMdAdd } from "react-icons/io";
import { useLocation} from 'react-router-dom';

function CGPA () {
    const [semesters, setSemesters] = useState([{id : "1" , semester : "", sgpa : "", credits : ""}]);
    const [cgpa, setCgpa] = useState(null);
    const [error, setError] = useState("");
    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function onDelete(id) {
        setSemesters(semesters.filter((semester) => semester.id !== id));
    }

    function onChange(id, field, value) {
        setSemesters(
            semesters.map((semester) => semester.id === id ?
            {...semester, [field] : value} : semester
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
        if (semesters.length === 0) {
            alert("Please add at least one semester!");
            return;
        }

        let denominator = 0;
        let numerator = 0;

        for (const semester of semesters) {
            const credits = Number(semester.credits);
            const sgpa = Number(semester.sgpa);

            if (
                semester.semester == "" ||
                semester.sgpa == "" ||
                semester.credits == "" ||
                semester.semester <= 0 || semester.semester > 10 ||
                credits <= 0 ||
                sgpa < 0 || sgpa > 10
            ) {
                setError ("Please enter valid details for all semesters!");
                setCgpa(null);
                return;
            }

            denominator += credits;
            numerator += sgpa * credits;
        };
        setError("");
        setCgpa(numerator/denominator);
    }

    return (
        <>
            <Navbar name={name} />
            <div>
                <div>Your CGPA</div>
                <button onClick={addSemester}><IoMdAdd size={22} /> Add Semester</button>
            </div>
            <div>
                <div>Semester</div>
                <div>SGPA</div>
                <div>Total Credits</div>
            </div>

            {semesters.map((semester) => (
                <CGPAinput key={semester.id} row={semester} onChange={onChange} onDelete = {() => onDelete(semester.id)}/>
            ))}

            <div>{error}</div>
            <button onClick={handleSubmit}>Calculate CGPA</button>
            {cgpa !== null && <Result display = "CGPA" result = {cgpa} />}
        </>
    );
}

export default CGPA;