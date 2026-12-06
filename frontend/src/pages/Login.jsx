import {Link} from 'react-router'
import {useState} from "react";

function Login() {
    const [showPassword, setShowPassword] = useState(false)
    return (
        <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">

                <div className="card shadow-sm border-0 p-4">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Welcome Back</h2>
                        <p className="text-muted">
                            Login to your SafeTrack account
                        </p>
                    </div>

                    <form>
                        <div className="mb-3">
                            <label className="form-label">
                                Username
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your username"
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
                            <Link to="/forgot-password" className="auth-link small">
                                Forgot Password?
                            </Link>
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
