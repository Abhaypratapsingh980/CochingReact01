import { useState } from 'react'

function FruitList() {
  const [fruits, setFruits] = useState(['apple', 'banana'])

  return (
    <>
      <h2>Fruits</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={`${fruit}-${index}`}>{fruit}</li>
        ))}
      </ul>
      <button onClick={() => setFruits((currentFruits) => [...currentFruits, 'mango'])}>
    
      </button>
    </>
  )
}

export default FruitList
