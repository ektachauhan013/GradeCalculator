import { useId } from 'react';
import { MdDelete } from "react-icons/md";
import '../componentsCSS/cgpainput.css';

function CGPAinput ({row, onChange, onDelete}) {
    const uid = useId();

    return (
        <div className="cgpa-row">
            <div className="cgpa-field cgpa-field-semester">
                <label className="cgpa-mobile-label" htmlFor={`${uid}-semester`}>Semester</label>
                <input id={`${uid}-semester`} className="semester cgpa-input tabular-nums" type="number" placeholder="e.g : 1" min="1" max="10" value={row.semester} onChange={(e) => onChange(row.id, "semester", e.target.value)} required/>
            </div>
            <div className="cgpa-field">
                <label className="cgpa-mobile-label" htmlFor={`${uid}-sgpa`}>SGPA</label>
                <input id={`${uid}-sgpa`} className="sgpa cgpa-input tabular-nums" type="number" placeholder="e.g : 8.90" min="0" max="10" step="0.01" value={row.sgpa} onChange={(e) => onChange(row.id, "sgpa", e.target.value)} required/>
            </div>
            <div className="cgpa-field">
                <label className="cgpa-mobile-label" htmlFor={`${uid}-credits`}>Total Credits</label>
                <input id={`${uid}-credits`} className="credits cgpa-input tabular-nums" type="number" placeholder="e.g : 22" min="1" value={row.credits} onChange={(e) => onChange(row.id, "credits", e.target.value)} required/>
            </div>
            <button type="button" className="cgpa-delete-btn" onClick={onDelete} aria-label="Delete semester">
                <MdDelete size={22} aria-hidden="true" />
            </button>
        </div>
    );
}

export default CGPAinput;
