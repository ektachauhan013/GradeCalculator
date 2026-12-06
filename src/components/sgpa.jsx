import { useState } from 'react';
import SGPAinput from './sgpainput';

function sgpa() {
    const [subject, setSubject] = useState({});

    function onDelte() {
        
    }

    function handleClick() {
        
    }

    return (
        <>
            <div>
                <div>Subject</div>
                <div>Marks</div>
                <div>Credits</div>
                <div>Grade Point</div>
            </div>
            <SGPAinput onDelete={onDelete}/>
            <button>Calculate SGPA</button>
            <div>SGPA : {sgpa}</div>
        </>
    );
}

export default sgpa;