import './App.css'
import ChildA from './contaxt/ChildA'

function App() {
  const fullName = 'Abhay Pratap Singh'

  return (
    <>
      <h1>Context example</h1>
      <ChildA name={fullName} />
    </>
  )
}

export default App
