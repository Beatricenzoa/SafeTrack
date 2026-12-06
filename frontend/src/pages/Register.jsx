import {Link} from 'react-router'
import {useState} from "react";

function Register() {
    const [showPassword, setShowPassword] = useState(false)
    return (
        <div className="row justify-content-center">
            <div className="col-md-7 col-lg-6">

                <div className="card shadow-sm border-0 p-4">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Create Account</h2>
                        <p className="text-muted">
                            Register for a SafeTrack account
                        </p>
                    </div>

                    <form>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">First Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your first name"
                                     required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Last Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your last name"
                                     required
                                />
                            </div>
                        </div>


                        <div className="mb-3">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email address"
                                 required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Username</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Choose a username"
                                 required
                            />
                        </div>


                        <div className="mb-3">
                            <label className="form-label">Password</label>

                            <div className="input-group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    placeholder="Create a password"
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
