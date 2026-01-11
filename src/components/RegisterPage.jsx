import { useState } from "react"
import { useNavigate } from "react-router-dom";


export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle');

  function handleName(e) {
    setName(e.target.value);
  }
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handlePassword(e){
    setPassword(e.target.value)
  }

  const handleSubmit = async (event) => {
    console.log("password: "+password)
    event.preventDefault();
    setStatus('loading');
    try {
      const response = await fetch('http://localhost:3000/users/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      const result = await response.json();
      console.log('Success:', result);
      setStatus('success');
      navigate("/homepage");
      setName('');
      setEmail('');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }
  return (
    <>
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" value={name} onChange={handleName} disabled={status === "loading"} />
        <label htmlFor="email">Email</label>
        <input type="email" name="email" value={email} onChange={handleEmail} disabled={status === "loading"} />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" value={password} onChange={handlePassword} disabled={status === "loading"} />
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Saving...' : 'Submit'}
        </button>
        {status === 'success' && <p>User created successfully</p>}
        {status === 'error' && <p>Failed to create user</p>}
      </form>
    </>
  )
}