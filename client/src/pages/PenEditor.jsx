import React, { useState } from 'react';

function PenEditorHeader({ id, handleFork }) {
    const [penName, setPenName] = useState("Untitled Pen");

    return (
        <div className="row bg-dark py-2 px-3 align-items-center border-bottom">
            <div className="col d-flex align-items-center">
                <input
                    type="text"
                    className="form-control bg-dark text-warning border-0 fw-semibold fs-5"
                    value={penName}
                    onChange={(e) => setPenName(e.target.value)}
                    placeholder="Pen Name"
                    style={{ maxWidth: '300px' }}
                />
            </div>

            <div className="col text-end">
                {id && (
                    <button className="btn btn-outline-warning me-2" onClick={handleFork}>
                        Fork
                    </button>
                )}
                <button className="btn btn-outline-warning">Save</button>
            </div>
        </div>
    );
}

export default PenEditorHeader;
