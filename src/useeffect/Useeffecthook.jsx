import { useEffect, useState } from 'react'

const Useeffect = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController( )

    const fetchUsers = async () => {
      try {
        const response = await fetch(' https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        })

        if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message)
        }
      } finally {
        if ( !controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    return () => controller.abort()
  }, [])

  return (
    <div>
      <h1>useEffect Hook</h1>
      {loading && <p>Loading users...</p>}
      {error && <p role="alert">Error: {error}</p>}
      {!loading && !error && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Useeffect
