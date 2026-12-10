import API_BASE_URL from '../api'
import {Link, useLocation, useNavigate} from 'react-router'
import {useState} from "react";

function Login() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        username: "",
        password: ""
    })
    const [message, setMessage] = useState("")
    const location = useLocation()

    const successMessage = location.state?.message
    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage("")
        try {
            const response = await fetch(`${API_BASE_URL}/api/login/`, {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                navigate("/")
            } else {
                setMessage(data.error || "Invalid username or password.")
            }
        } catch {
            setMessage("Unable to connect to the server. Please try again.")
        }
    }
    return (
        <div className="row justify-content-center mb-5">
            <div className="col-md-6 col-lg-5">

                <div className="card shadow-sm border-0 p-4">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Welcome Back</h2>
                        <p className="text-muted">
                            Login to your SafeTrack account
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {(successMessage || message) && (
                            <div className={`alert ${successMessage ? "alert-success" : "alert-danger"} text-center`}>
                                {successMessage || message}
                            </div>
                        )}
                        <div className="mb-3">
                            <label htmlFor="username" className="form-label">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                className="form-control"
                                placeholder="Enter your username"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <div className="input-group">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    required
                                />

                                <button
                                    className="btn password-toggle"
                                    type="button"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                        </div>
                        <div className="text-center mb-3">
                            <a
                                href={`${API_BASE_URL}/password-reset/`}
                                className="auth-link small"
                            >
                                Forgot Password?
                            </a>
                        </div>

                        <button
                            type="submit"
                            className="btn custom-btn w-100"
                        >
                            Login
                        </button>
                    </form>

                    <p className="text-center mt-4 mb-0">
                        Don't have an account?{' '}
                        <Link className="auth-link" to="/register">
                            Register
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Login
