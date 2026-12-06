import {Link} from 'react-router'

function Navbar() {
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
                                    <Link className="dropdown-item" to="/all-reports">
                                        All Reports
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        {/* Account dropdown */}
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                Account
                            </a>

                            <ul className="dropdown-menu dropdown-menu-end">
                                <li>
                                    <Link className="dropdown-item" to="/profile">
                                        My Profile
                                    </Link>
                                </li>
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
                            </ul>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
