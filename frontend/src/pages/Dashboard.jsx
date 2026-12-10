import API_BASE_URL from '../api'
import {useLocation, useNavigate} from "react-router";
import {useEffect, useState} from "react";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const [message, setMessage] = useState(location.state?.message || "");
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isSafetyOfficer, setIsSafetyOfficer] = useState(false);

    // Clear navigation message after displaying it
    useEffect(() => {
        if (location.state?.message) {
            navigate(location.pathname, {
                replace: true,
                state: null
            });
        }
    }, [location, navigate]);

    // Fetch reports
    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/reports/`,
                    {
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setReports(Array.isArray(data) ? data : data.results || []);
                } else {
                    setError(data.error || "Failed to load reports.");
                }

            } catch {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    //Fetch user
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/user/`, {
                    credentials: "include"
                });

                if (response.ok) {
                    const data = await response.json();
                    setIsSafetyOfficer(data.is_safety_officer);
                }
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };

        fetchUser();
    }, []);

    // Calculate report statistics
    const totalReports = reports.length;

    const pendingReports = reports.filter(
        report => report.status === "Pending"
    ).length;

    const inProgressReports = reports.filter(
        report => report.status === "In Progress"
    ).length;

    const resolvedReports = reports.filter(
        report => report.status === "Resolved"
    ).length;

    const hazardReports = reports.filter(
        report => report.report_type === "Hazard"
    ).length;

    const incidentReports = reports.filter(
        report => report.report_type === "Incident"
    ).length;

    // Get the five most recent reports
    const recentReports = [...reports]
        .sort(
            (a, b) =>
                new Date(b.date_reported) - new Date(a.date_reported)
        )
        .slice(0, 5);

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString();
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div className="container py-4">

            {message && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {message}
                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setMessage("")}
                    ></button>
                </div>
            )}

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div className="mb-4">
                <h2 className="fw-bold">Dashboard</h2>
                <p className="text-muted">
                    Welcome to SafeTrack. Here's an overview of your reports.
                </p>
            </div>

            {/* Report Statistics */}
            <div className="row g-3 mb-4">

                <div className="col-sm-6 col-lg-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">Total Reports</p>
                            <h3 className="fw-bold">{totalReports}</h3>
                            <i className="bi bi-file-earmark-text text-primary fs-4"></i>
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-lg-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">Pending</p>
                            <h3 className="fw-bold">{pendingReports}</h3>
                            <i className="bi bi-clock-history text-warning fs-4"></i>
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-lg-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">In Progress</p>
                            <h3 className="fw-bold">{inProgressReports}</h3>
                            <i className="bi bi-arrow-repeat text-primary fs-4"></i>
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-lg-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">Resolved</p>
                            <h3 className="fw-bold">{resolvedReports}</h3>
                            <i className="bi bi-check-circle text-success fs-4"></i>
                        </div>
                    </div>
                </div>

            </div>

            {/* Report Types */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                    <h5 className="fw-bold mb-3">Report Breakdown</h5>

                    <div className="row g-3">
                        <div className="col-md-6">
                            <div className="p-3 rounded bg-light">
                                <div className="d-flex justify-content-between">
                                    <span>Potential Hazards</span>
                                    <strong>{hazardReports}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="p-3 rounded bg-light">
                                <div className="d-flex justify-content-between">
                                    <span>Actual Incidents</span>
                                    <strong>{incidentReports}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Reports */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="fw-bold mb-0">Recent Reports</h5>

                        <button
                            className="btn custom-btn btn-sm"
                            onClick={() => navigate(
                                isSafetyOfficer ? "/all-reports" : "/my-reports"
                            )}
                        >
                            View Reports
                        </button>
                    </div>

                    {recentReports.length === 0 ? (
                        <p className="text-muted mb-0">
                            No reports have been submitted yet.
                        </p>
                    ) : (
                        <>
                            {/* Desktop table */}
                            <div className="table-responsive d-none d-md-block">
                                <table className="table table-hover align-middle">
                                    <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Type</th>
                                        <th>Status</th>
                                        <th>Date Reported</th>
                                        <th></th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {recentReports.map(report => (
                                        <tr key={report.id}>
                                            <td>{report.title}</td>
                                            <td>{report.report_type}</td>
                                            <td>
                            <span className={`badge ${
                                report.status === "Pending"
                                    ? "bg-warning text-dark"
                                    : report.status === "In Progress"
                                        ? "bg-primary"
                                        : "bg-success"
                            }`}>
                                {report.status}
                            </span>
                                            </td>
                                            <td>{formatDate(report.date_reported)}</td>
                                            <td>
                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => navigate(`/reports/${report.id}`)}
                                                >
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile cards */}
                            <div className="d-md-none">
                                {recentReports.map(report => (
                                    <div key={report.id} className="border rounded p-3 mb-3">
                                        <h6 className="fw-bold mb-2">{report.title}</h6>

                                        <p className="text-muted small mb-2">
                                            {report.report_type}
                                        </p>

                                        <div className="mb-2">
                    <span className={`badge ${
                        report.status === "Pending"
                            ? "bg-warning text-dark"
                            : report.status === "In Progress"
                                ? "bg-primary"
                                : "bg-success"
                    }`}>
                        {report.status}
                    </span>
                                        </div>

                                        <p className="text-muted small mb-3">
                                            Date Reported: {formatDate(report.date_reported)}
                                        </p>

                                        <button
                                            className="btn btn-sm btn-outline-primary w-100"
                                            onClick={() => navigate(`/reports/${report.id}`)}
                                        >
                                            View Report
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                </div>
            </div>

        </div>
    );
}

export default Dashboard;
