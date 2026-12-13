import { useState, useEffect } from 'react'
import axios from 'axios'

const Axoisee = () => {

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function handleClick() {
            try {
                const result = await axios.get('https://jsonplaceholder.typicode.com/users')
                setData(result.data)
            } catch (error) {
                console.log('Error', error);
            }
            finally {
                setLoading(false)
            }
        }
        handleClick()
    }, [])

    return (
        <div>
            <h1>API Data Json</h1><br />
            {loading && <h1>Loading users..........</h1>}
            {
                data.map((item) => {
                    return (
                        <div key={item.id}>
                            <h1>name: {item.name}</h1>
                            <p>Email:{item.email}</p>
                            <p>street: {item.address.street}</p><hr />
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Axoisee;
