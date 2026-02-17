import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState();

  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
    .then((res) => res.json())
    .then((data) => setMessage(data.message))
    .catch((err) => console.log("Faild to fetch data: ", err))
  },[])

  console.log("message: ", message);
  

  return (
    <>
      <h1>Welcome to simple backend</h1>
      <h2>message: {message}</h2>
    </>
  )
}

export default App
