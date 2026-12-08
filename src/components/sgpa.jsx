import { useState } from 'react';
import SGPAinput from './sgpainput';
import Result from './result';
import Navbar from './navbar'
import { IoMdAdd } from "react-icons/io";
import { useLocation} from 'react-router-dom';
import '../componentsCSS/sgpa.css';

function SGPA() {
    const [subjects, setSubjects] = useState([{id : "1", subject : "", marks : "", credits : ""}]);
    const [sgpa, setSgpa] = useState(null);
    const [error, setError] = useState("");
    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function gradeCalc (mark) {
        if (mark === "") return "";
        const marks = Number(mark);
        if (marks > 100 || marks < 0) {
            return "INVALID";
        }

        if (marks >= 92.5 && marks <= 100) {
            return 10;
        }
        else if (marks >= 84.5) {
            return 9;
        }
        else if (marks >= 76.5) {
            return 8;
        }
        else if (marks >= 68.5) {
            return 7;
        }
        else if (marks >= 60.5) {
            return 6;
        }
        else if (marks >= 52.5) {
            return 5;
        }
        else if (marks >= 44.5) {
            return 4;
        }
        else {
            return 0;
        }
    }

    function onChange(id, field, value) {
        setSubjects (
            subjects.map((subject) => subject.id === id ?
            {...subject , [field] : value} : subject
        ));
        setError("");
    }

    function onDelete(id) {
        setSubjects(subjects.filter((subject) => subject.id !== id));
        setError("");
    }

    function addSubject() {
        setSubjects([
            ...subjects,
            {
                id : Date.now(),
                subject : "",
                marks : "",
                credits : ""
            }
        ]);
        setError("");
    }

    function handleSubmit() {
        if (subjects.length === 0) {
            setError("Please add at least one subject!");
            return;
        }

        let totalPoints = 0;
        let totalCredits = 0;

        for (const subject of subjects) {
            const credits = Number(subject.credits);
            const marks = Number(subject.marks);

            if (
                subject.subject.trim() === "" ||
                subject.marks === "" ||
                subject.credits === "" ||
                marks < 0 || marks > 100 ||
                credits <= 0
            ) {
                setError("Please enter valid details for all subjects!");
                setSgpa(null);
                return;
            }
            
            totalCredits += credits;
            totalPoints += gradeCalc(marks) * credits;
        };
        setError("");
        setSgpa(totalPoints/totalCredits);

    }

    return (
        <>
            <Navbar name={name} />
            <main className="sgpa-page">
                <div className="sgpa-container">
                    <div className="sgpa-header">
                        <h1 className="sgpa-title">Your SGPA</h1>
                        <button type="button" className="sgpa-add-btn" onClick={addSubject}><IoMdAdd size={20} aria-hidden="true" /> Add Subject</button>
                    </div>
                    <div className="sgpa-columns">
                        <div>Subject</div>
                        <div>Marks</div>
                        <div>Credits</div>
                        <div className="sgpa-col-center">Grade Point</div>
                        <div aria-hidden="true"></div>
                    </div>

                    <div className="sgpa-rows">
                        {subjects.map ((subject) => (
                            <SGPAinput key={subject.id} row={subject} onChange={onChange} onDelete={() => onDelete(subject.id)} grade={gradeCalc(subject.marks)}/>
                        ))}
                    </div>

                    <div className="sgpa-error" role="alert">{error}</div>
                    <div className="sgpa-actions">
                        <button type="button" className="sgpa-submit-btn" onClick={handleSubmit}>Calculate SGPA</button>
                    </div>
                    {sgpa !== null && <Result display = "SGPA" result = {sgpa} />}
                </div>
            </main>
        </>
    );
}

export default SGPA;