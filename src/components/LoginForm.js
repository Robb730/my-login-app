import React from 'react'
import Inputs from './Inputs';
import LoginBtn from './LoginBtn';

function LoginForm(props) {
  return (
    <div className='bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-10 w-80 justify-center items-center'>
      <form className='login-form'>
        <div className='text-center mb-10'>
            <h1 className='text-2xl text-white font-semibold'>Login</h1>
        </div>
        
        <Inputs 
          label="Username"
          value={props.username}
          onChange={(e) => props.setUsername(e.target.value)}
        />
        <Inputs
          label="Password"
          value={props.password}
          type="password"
          onChange={(e) => props.setPassword(e.target.value)}
        />

        <div className='text-center'>
            <LoginBtn handleLogin={props.handleLoginCode}/>
        </div>
        
      </form>
    </div>
  );
}

export default LoginForm