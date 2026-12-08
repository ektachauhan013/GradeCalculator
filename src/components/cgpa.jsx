import {useState} from 'react';
import CGPAinput from './cgpainput';
import Result from './result';
import Navbar from './navbar'
import { IoMdAdd } from "react-icons/io";
import { useLocation} from 'react-router-dom';
import '../componentsCSS/cgpa.css';

function CGPA () {
    const [semesters, setSemesters] = useState([{id : "1" , semester : "", sgpa : "", credits : ""}]);
    const [cgpa, setCgpa] = useState(null);
    const [error, setError] = useState("");
    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function onDelete(id) {
        setSemesters(semesters.filter((semester) => semester.id !== id));
        setError("");
    }

    function onChange(id, field, value) {
        setSemesters(
            semesters.map((semester) => semester.id === id ?
            {...semester, [field] : value} : semester
        ));
        setError("");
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
        setError("");
    }

    function handleSubmit() {
        if (semesters.length === 0) {
            setError("Please add at least one semester!");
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
            <main className="cgpa-page">
                <div className="cgpa-container">
                    <div className="cgpa-header">
                        <h1 className="cgpa-title">Your CGPA</h1>
                        <button type="button" className="cgpa-add-btn" onClick={addSemester}><IoMdAdd size={20} aria-hidden="true" /> Add Semester</button>
                    </div>
                    <div className="cgpa-columns">
                        <div>Semester</div>
                        <div>SGPA</div>
                        <div>Total Credits</div>
                        <div aria-hidden="true"></div>
                    </div>

                    <div className="cgpa-rows">
                        {semesters.map((semester) => (
                            <CGPAinput key={semester.id} row={semester} onChange={onChange} onDelete = {() => onDelete(semester.id)}/>
                        ))}
                    </div>

                    <div className="cgpa-error" role="alert">{error}</div>
                    <div className="cgpa-actions">
                        <button type="button" className="cgpa-submit-btn" onClick={handleSubmit}>Calculate CGPA</button>
                    </div>
                    {cgpa !== null && <Result display = "CGPA" result = {cgpa} />}
                </div>
            </main>
        </>
    );
}

export default CGPA;