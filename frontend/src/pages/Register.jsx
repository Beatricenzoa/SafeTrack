import API_BASE_URL from '../api'
import {Link, useNavigate} from 'react-router'
import {useState} from "react";

function Register() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        username: "",
        password: ""
    })
    const [message, setMessage] = useState("")
    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage("")

        try {
            const response = await fetch(`${API_BASE_URL}/api/register/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                navigate("/login", {
                    state: {
                        message: "Account created successfully! Please log in."
                    }
                })
            } else {
                const errors = Object.values(data).flat()
                setMessage(errors[0] || "Registration failed. Please check your details.")
            }

        } catch {
            setMessage("Unable to connect to the server. Please try again.")
        }
    }

    return (
        <div className="row justify-content-center mb-5">
            <div className="col-md-7 col-lg-6">

                <div className="card shadow-sm border-0 p-4">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Create Account</h2>
                        <p className="text-muted">
                            Register for a SafeTrack account
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {message && (
                            <div className="alert alert-info text-center">
                                {message}
                            </div>
                        )}
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="first_name" className="form-label">First Name</label>
                                <input
                                    id="first_name"
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your first name"
                                    value={formData.first_name}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        first_name: e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1)
                                    })}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="last_name" className="form-label">Last Name</label>
                                <input
                                    id="last_name"
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your last name"
                                    value={formData.last_name}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        last_name: e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1)
                                    })}
                                    required
                                />
                            </div>
                        </div>


                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                className="form-control"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="username" className="form-label">Username</label>
                            <input
                                id="username"
                                type="text"
                                className="form-control"
                                placeholder="Choose a username"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                required
                            />
                        </div>


                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>

                            <div className="input-group">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    required
                                />

                                <button
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="btn password-toggle"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn custom-btn w-100"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-center mt-4 mb-0">
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">
                            Login
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Register
