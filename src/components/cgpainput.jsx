import { MdDelete } from "react-icons/md";

function CGPAinput ({row, onChange, onDelete}) {
    return (
        <>
            <div>
                <input className="semester" type="number" placeholder="e.g : 1" min="1" max="10" value={row.semester} onChange={(e) => onChange(row.id, "semester", e.target.value)} required/>
                <input className="sgpa" type="number" placeholder="e.g : 8.90" min="0" max="10" step="0.01" value={row.sgpa} onChange={(e) => onChange(row.id, "sgpa", e.target.value)} required/>
                <input className="credits" type="number" placeholder="e.g : 22" min="1" value={row.credits} onChange={(e) => onChange(row.id, "credits", e.target.value)} required/>
                <button onClick={onDelete}><MdDelete /></button>
            </div>
        </>
    );
}

export default CGPAinput;