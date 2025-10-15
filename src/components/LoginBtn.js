import React from 'react'

function LoginBtn ({handleLogin}) {
  return (
    <button onClick={handleLogin} className='bg-white p-1 w-28 rounded-full font-semibold mt-5 hover:bg-gray-300 duration-300'>Login</button>
  )
}

export default LoginBtn