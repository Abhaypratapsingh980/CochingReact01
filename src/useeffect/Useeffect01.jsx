import React from 'react'
import { useState ,useEffect} from 'react'

const Useeffect01 = () => {
  let [users, setUsers] = useState([])

   useEffect(()=>{
    
     async function handleClick() {
      
      let data = await fetch('https://jsonplaceholder.typicode.com/users')
      data = await data.json()
      setUsers(data)

    
  }
  handleClick()
   },[])

  

  return (
    <div>
      <h1>API Data Json</h1>br
       {loading && <p>Loading users...</p>}
      {
        users.map((item) => {
          return (
            <>
              <h1>name: {item.name}</h1>
              <p>Email:{item.email}</p>
              <p>street: {item.address.street}</p><hr />
            </>
          )
        })
      }
    </div>
  )
}

export default Useeffect01
