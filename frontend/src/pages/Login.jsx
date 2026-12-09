import {Link, useNavigate} from 'react-router'
import {useState} from "react";

function Login() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        username: "",
        password: ""
    })
    const [message, setMessage] = useState("")
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await fetch("http://localhost:8000/api/login/", {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                setMessage(data.message)
                navigate("/")
            } else {
                setMessage(data.error)
            }
        } catch (error) {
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
                        {message && (
                            <div className="alert alert-info text-center">
                                {message}
                            </div>
                        )}
                        <div className="mb-3">
                            <label className="form-label">
                                Username
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your username"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Password
                            </label>
                            <div className="input-group">
                                <input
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
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                        </div>
                        <div className="text-center mb-3">
                            <a
                                href="http://localhost:8000/password-reset/"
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
