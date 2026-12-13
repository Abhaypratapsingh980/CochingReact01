import { useState } from 'react'

function Hooks() {
    let [count, setCount] = useState(1);


    return (
        <>
        <h1>Hooks</h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment </button>
        </>
    )
}

export default Hooks
