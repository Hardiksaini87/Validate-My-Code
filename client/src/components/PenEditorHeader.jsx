// client/src/components/PenEditorHeader.jsx

import { useState } from 'react';
import './PenEditorHeader.css';

function PenEditorHeader({ id, handleFork, handleSave }) {
    const [penName, setPenName] = useState("Untitled");
    const [editing, setEditing] = useState(false);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            setEditing(false);
            handleSave();
        }
    };

    const handleBlur = () => {
        setEditing(false);
        handleSave();
    };

    return (
        <div className="row bg-dark py-2 px-3 align-items-center border-bottom">
            {/* Left Side: Logo + Pen Name */}
            <div className="col d-flex align-items-center gap-3">
                <div className="codepen-logo">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="30"
                        height="30"
                        viewBox="0 0 138 138"
                        fill="none"
                    >
                        <polygon
                            fill="none"
                            stroke="#facc15"
                            strokeWidth="10"
                            points="69,10 10,48 69,86 128,48 69,10 69,86 69,128 69,86 10,48 10,90 69,128 128,90 128,48"
                        />
                    </svg>
                </div>

                {/* Editable Pen Name */}
                {editing ? (
                    <input
                        type="text"
                        value={penName}
                        onChange={(e) => setPenName(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleBlur}
                        autoFocus
                        className="form-control bg-dark text-warning border border-warning rounded fw-semibold fs-5 px-2"
                        style={{ maxWidth: '300px' }}
                    />
                ) : (
                    <h5
                        className="m-0 text-warning fw-semibold"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setEditing(true)}
                    >
                        {penName}
                    </h5>
                )}
            </div>

            {/* Right Side: Fork Button */}
            <div className="col text-end">
                {id && (
                    <button className="btn btn-outline-warning me-2" onClick={handleFork}>
                        Fork
                    </button>
                )}
            </div>
        </div>
    );
}

export default PenEditorHeader;
