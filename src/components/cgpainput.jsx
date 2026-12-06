import { MdDelete } from "react-icons/md";

function CGPAinput ({onDelete}) {
    return (
        <>
            <div>
                <input className="semester" type="text" placeholder="e.g : 1" min="1" max="10" required/>
                <input className="sgpa" type="number" placeholder="e.g : 8.90" min="0" max="10" step="0.01" required/>
                <input className="totalCredits" type="number" placeholder="e.g : 22" min="1" required/>
                <button onClick={onDelete}><MdDelete /></button>
            </div>
        </>
    );
}

export default CGPAinput;