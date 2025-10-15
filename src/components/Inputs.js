import React from 'react'

function Inputs({label, value, onChange, type = "text"}) {
  return (
    <div>
        <div className="input-group flex flex-col space-y-1 w-full mb-5">
            <label className="text-white text-sm font-medium mb-2">{label}</label>
            <input
                className="p-2 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white duration-300"
                type = {type}
                value={value}
                onChange={onChange}
                required
            />
        </div>
    </div>
  );
}

export default Inputs