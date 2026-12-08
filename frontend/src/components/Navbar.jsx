import {Link, useLocation, useNavigate} from 'react-router'
import {useEffect, useState} from "react";

function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()
    const [user, setUser] = useState(null)
    const initials = user ? `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase() : ""
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/user/", {
                    credentials: "include"
                })

                if (response.ok) {
                    const data = await response.json()
                    setUser(data)
                } else {
                    setUser(null)
                }

            } catch (error) {
                setUser(null)
            }
        }

        fetchUser()
    }, [location])
    const handleLogout = async () => {
        try {
            // First, obtain the CSRF cookie
            await fetch("http://localhost:8000/api/csrf/", {
                credentials: "include"
            })

            // Read the CSRF token from the browser cookie
            const csrfToken = document.cookie
                .split("; ")
                .find(row => row.startsWith("csrftoken="))
                ?.split("=")[1]

            // Send the logout request
            const response = await fetch("http://localhost:8000/api/logout/", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrfToken
                }
            })

            if (response.ok) {
                navigate("/login")
            } else {
                alert("Logout failed. Please try again.")
            }

        } catch (error) {
            alert("Unable to connect to the server.")
        }
    }
    return (
        <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    SafeTrack
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">
                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Dashboard
                            </Link>
                        </li>

                        {/* Reports dropdown */}
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                Reports
                            </a>

                            <ul className="dropdown-menu">
                                <li>
                                    <Link className="dropdown-item" to="/submit-report">
                                        Submit Report
                                    </Link>
                                </li>
                                <li>
                                    <Link className="dropdown-item" to="/my-reports">
                                        My Reports
                                    </Link>
                                </li>
                                <li>
                                    <Link className="dropdown-item" to="/assigned-reports">
                                        Assigned to Me
                                    </Link>
                                </li>
                                {user?.is_safety_officer && (
                                    <li>
                                        <Link className="dropdown-item" to="/all-reports">
                                            All Reports
                                        </Link>
                                    </li>
                                )}
                            </ul>
                        </li>

                        {/* Account dropdown */}
                        <li className="nav-item dropdown">

                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center gap-2"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                {user ? (
                                    <span className="user-account">
                                        <span className="user-initials">{initials}</span>
                                        <span>{user.first_name}</span>
                                    </span>
                                ) : (
                                    "Account"
                                )}
                            </a>

                            <ul className="dropdown-menu dropdown-menu-end">

                                {user ? (
                                    <>
                                        <li>
                                            <Link className="dropdown-item" to="/profile">
                                                My Profile
                                            </Link>
                                        </li>

                                        <li>
                                            <button
                                                className="dropdown-item"
                                                onClick={handleLogout}
                                            >
                                                Logout
                                            </button>
                                        </li>
                                    </>
                                ) : (
                                    <>
                                        <li>
                                            <Link className="dropdown-item" to="/login">
                                                Login
                                            </Link>
                                        </li>

                                        <li>
                                            <Link className="dropdown-item" to="/register">
                                                Register
                                            </Link>
                                        </li>
                                    </>
                                )}

                            </ul>

                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
