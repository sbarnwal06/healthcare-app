import React, { useState } from 'react'
import "./Login.css";
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))

        setError("")
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);

        const result = await login(
            formData.username,
            formData.password
        )

        if (result.success) {
            navigate('/dashboard')
        } else {
            setError(result.message);
        }

        setLoading(false)

    }

    return (

        <div className='login-container'>
            <div className="login-card">
                <h1>HealthCare Portal</h1>
                <p>Please login to continue</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <Input
                            label="Username"
                            name="username"
                            value={formData.username}
                            placeholder='Enter Username'
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                             <Input
                            label="Password"
                            name="password"
                            value={formData.password}
                            placeholder='Enter password'
                            onChange={handleChange}
                        />
                    </div>
                    {
                        error && (
                            <p className='error'>{error}</p>
                        )
                    }
                    <Button
                        type="submit"
                    >
                        {loading
                            ?
                            "Logging In..."
                            :
                            "Login"}
                    </Button>
                </form>
            </div>
        </div>
    )
}

export default Login