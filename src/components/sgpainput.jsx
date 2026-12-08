import { MdDelete } from "react-icons/md";

function SGPAinput ({row, onChange, grade, onDelete}) {
    return (
        <div>
            <input className="subject" type="text" value = {row.subject} onChange={(e) => onChange(row.id, "subject", e.target.value)} placeholder="e.g : EVS" required/>
            <input className="marks" type="number" value = {row.marks} onChange={(e) => onChange(row.id, "marks", e.target.value)} placeholder="e.g : 87" min="0" max="100" step="0.01" required/>
            <input className="credits" type="number" value = {row.credits} onChange={(e) => onChange(row.id, "credits", e.target.value)} placeholder="e.g : 4" min="1" required/>
            <div className="gradePoint">{grade}</div>
            <button onClick={onDelete}><MdDelete size={22}/></button>
        </div>
    );
}

export default SGPAinput;