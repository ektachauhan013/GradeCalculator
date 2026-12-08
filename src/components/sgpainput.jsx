import { useId } from 'react';
import { MdDelete } from "react-icons/md";
import '../componentsCSS/sgpainput.css';

function SGPAinput ({row, onChange, grade, onDelete}) {
    const uid = useId();

    return (
        <div className="sgpa-row">
            <div className="sgpa-field sgpa-field-subject">
                <label className="sgpa-mobile-label" htmlFor={`${uid}-subject`}>Subject</label>
                <input id={`${uid}-subject`} className="subject sgpa-input" type="text" value = {row.subject} onChange={(e) => onChange(row.id, "subject", e.target.value)} placeholder="e.g : EVS" required/>
            </div>
            <div className="sgpa-field">
                <label className="sgpa-mobile-label" htmlFor={`${uid}-marks`}>Marks</label>
                <input id={`${uid}-marks`} className="marks sgpa-input tabular-nums" type="number" value = {row.marks} onChange={(e) => onChange(row.id, "marks", e.target.value)} placeholder="e.g : 87" min="0" max="100" step="0.01" required/>
            </div>
            <div className="sgpa-field">
                <label className="sgpa-mobile-label" htmlFor={`${uid}-credits`}>Credits</label>
                <input id={`${uid}-credits`} className="credits sgpa-input tabular-nums" type="number" value = {row.credits} onChange={(e) => onChange(row.id, "credits", e.target.value)} placeholder="e.g : 4" min="1" required/>
            </div>
            <div className="sgpa-field sgpa-grade-field">
                <span className="sgpa-mobile-label">Grade Point</span>
                <div className={`gradePoint tabular-nums ${grade === "INVALID" ? "invalid" : ""}`}>{grade}</div>
            </div>
            <button type="button" className="sgpa-delete-btn" onClick={onDelete} aria-label="Delete subject">
                <MdDelete size={22} aria-hidden="true" />
            </button>
        </div>
    );
}

export default SGPAinput;
