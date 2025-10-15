import { useState } from 'react';
import loginbg from './components/images/bg2.png'
import LoginForm from './components/LoginForm';

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    if (username === "" || password === "") {
      alert("Please fill in both fields.");
      return;
    } else if (username === "admin" && password === "password") {
      alert("Welcome, " + username + "!");
    } else {
      alert("Invalid username or password.");
      return;
    }
  }
  return (
    <>
      <div className="h-screen bg-cover bg-center flex flex-col items-center justify-center"
      style={{
        backgroundImage: `url(${loginbg})`,
      }}>
        <LoginForm 
        username = {username}
        setUsername = {setUsername}
        password = {password}
        setPassword = {setPassword}
        handleLoginCode = {handleLogin}/>  
      </div>
    </>
  );
}

export default App;
