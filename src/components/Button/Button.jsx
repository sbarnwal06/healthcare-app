import "./Button.css";

import React from 'react'

const Button = ({
    children,
    type = "button",
    variant = "primary",
    size = "medium",
    disabled = false,
    onClick = false
}) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant} btn-${size}`}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

export default Button