import { useState } from 'react';
import SGPAinput from './sgpainput';
import Result from './result';
import Navbar from './navbar'
import { IoMdAdd } from "react-icons/io";
import { useLocation } from 'react-router-dom';

function SGPA() {
    const [subjects, setSubjects] = useState([{id : "1", subject : "", marks : "", credits : ""}]);
    const [sgpa, setSgpa] = useState(null);

    const location = useLocation();

    const name = location.state ? location.state.name : "Guest";

    function gradeCalc (mark) {
        if (mark >= 92.5 && mark <= 100) {
            return 10;
        }
        else if (mark >= 84.5) {
            return 9;
        }
        else if (mark >= 76.5) {
            return 8;
        }
        else if (mark >= 68.5) {
            return 7;
        }
        else if (mark >= 60.5) {
            return 6;
        }
        else if (mark >= 52.5) {
            return 5;
        }
        else if (mark >= 44.5) {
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
    }

    function onDelete(id) {
        setSubjects(subjects.filter((subject) => subject.id !== id));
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
    }

    function handleSubmit() {
        let totalPoints = 0;
        let totalCredits = 0;

        subjects.forEach(subject => {
            totalCredits += subject.credits;
            totalPoints += gradeCalc(subject.marks) * subject.credits;
        });

        setSgpa(totalPoints/totalCredits);

    }

    return (
        <>
            <Navbar name={name} />
            <div>
                <div>Your SGPA</div>
                <div onClick={addSubject}><IoMdAdd size={22} /> Add Subject</div>
            </div>
            <div>
                <div>Subject</div>
                <div>Marks</div>
                <div>Credits</div>
                <div>Grade Point</div>
            </div>
            <SGPAinput onChange={onChange} onDelete={() => onDelete(id)} grade={gradeCalc(marks)}/>
            <button onClick={handleSubmit}>Calculate SGPA</button>
            {!sgpa && <Result display = "SGPA" result = {sgpa} />}
        </>
    );
}

export default SGPA;