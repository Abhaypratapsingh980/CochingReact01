import { useState } from "react";

function Hide() {
    const [show, setShow] = useState(true);

    return (
        <>
            <h1>Hide data</h1>
            {show && <p>This is visible</p>}
            <button onClick={() => setShow((current) => !current)}>
            
            {show ? "Hide" : "Show"}

            </button>

        </>
    );
}

export default Hide;