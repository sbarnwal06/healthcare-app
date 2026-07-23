import React from 'react'
import "./Input.css";

const Input = ({
    children,
    type ="text",
    placeholder,
    value,
    onChange,
    name,
    label
}) => {
  return (
    <div className='input-group'>
        {label && (
            <label htmlFor={name}>
                {label}
            </label>
        )}
        <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        />
    </div>
  )
}

export default Input