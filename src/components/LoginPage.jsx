import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login(){
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState('idle'); 
    function handlePassword(e){
        setPassword(e.target.value);
    }
     function handleEmail(e){
        setEmail(e.target.value);
    }

    const handleSubmit = async(event)=>{
        event.preventDefault();
        setStatus('loading');
       try {
      const response = await fetch('http://localhost:3000/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',

        },
        body: JSON.stringify({email, password }), 
      });

      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      const result = await response.json();
      localStorage.setItem('token', result.token);
      console.log('Success:', result);
      setStatus('success');
      navigate("/homepage");
      setPassword(''); 
      setEmail(''); 
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
    }
    return (
        <>
        <form onSubmit={handleSubmit}>
        <label htmlFor="email">email</label>
        <input type="email" name="email" id="email" value={email} onChange={handleEmail} disabled={status === "loading"}/>
        <label htmlFor="password">password</label>
        <input type="password" name="password" value={password} onChange={handlePassword} disabled={status === "loading"}/>
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Saving...' : 'Submit'}
        </button>
        </form>
        <Link to="/register">Sing in</Link>
        </>
    )
}