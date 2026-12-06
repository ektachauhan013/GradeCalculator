import { MdDelete } from "react-icons/md";

function SGPAinput ({grade, onDelete}) {
    return (
        <div>
            <input className="subject" type="text" placeholder="e.g : EVS" required/>
            <input className="marks" type="number" placeholder="e.g : 87" min="0" max="100" step="0.1" required/>
            <input className="credits" type="number" placeholder="e.g : 4" min="1" required/>
            <div id="gradePoint">{grade}</div>
            <button onClick={onDelete}><MdDelete size={22}/></button>
        </div>
    );
}

export default SGPAinput;