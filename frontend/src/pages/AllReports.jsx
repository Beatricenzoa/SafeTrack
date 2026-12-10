import API_BASE_URL from '../api'
import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router";

function AllReports() {
    const navigate = useNavigate();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");

    useEffect(() => {
        const fetchReports = async () => {
            try {
                // First, check the logged-in user's role
                const userResponse = await fetch(`${API_BASE_URL}/api/user/`, {
                    credentials: "include"
                });

                if (!userResponse.ok) {
                    navigate("/login");
                    return;
                }

                const userData = await userResponse.json();

                // Redirect users who are not Safety Officers
                if (!userData.is_safety_officer) {
                    navigate("/", {
                        state: {
                            message: "You don't have permission to access this page."
                        }
                    });
                    return;
                }

                // Only Safety Officers can proceed to fetch all reports
                const response = await fetch(`${API_BASE_URL}/api/reports/`, {
                    credentials: "include"
                });

                const data = await response.json();

                if (response.ok) {
                    setReports(data);
                } else {
                    setError("Failed to retrieve reports.");
                }

            } catch  {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, [navigate]);
    if (loading) {
        return <p className="text-center mt-5">Loading reports...</p>;
    }

    if (error) {
        return <p className="alert alert-danger">{error}</p>;
    }

    const filteredReports = reports.filter(report =>
        (
            searchTerm === "" ||
            report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.category.toLowerCase().includes(searchTerm.toLowerCase())
        ) &&
        (
            statusFilter === "All" || report.status === statusFilter
        ) &&
        (
            typeFilter === "All" || report.report_type === typeFilter
        )
    );

    return (
        <div className="container my-5">

            <h2 className="mb-4">All Reports</h2>

            <p className="text-muted mb-4">
                View and manage all workplace hazard and incident reports.
            </p>

            {/* Search and filters */}
            <div className="row g-3 mb-4">

                {/* Search */}
                <div className="col-md-6 col-lg-4">
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by title, location or category..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <span className="input-group-text bg-white">
                            <i className="bi bi-search"></i>
                        </span>
                    </div>
                </div>

                {/* Status filter */}
                <div className="col-md-3 col-lg-4">
                    <select
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>

                {/* Report type filter */}
                <div className="col-md-3 col-lg-4">
                    <select
                        className="form-select"
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="All">All Report Types</option>
                        <option value="Hazard">Potential Hazard</option>
                        <option value="Incident">Actual Incident</option>
                    </select>
                </div>

            </div>

            {/* Reports cards */}
            <div className="row g-4">

                {filteredReports.map(report => (
                    <div className="col-md-6 col-lg-4" key={report.id}>

                        <div className="card h-100 shadow-sm border-0">
                            <div className="card-body d-flex flex-column">

                                <h5 className="card-title">
                                    {report.title}
                                </h5>

                                <p className="text-muted small mb-2">
                                    {report.report_type === "Hazard"
                                        ? "Potential Hazard"
                                        : "Actual Incident"}
                                </p>

                                <p className="mb-2">
                                    <strong>Category:</strong> {report.category}
                                </p>

                                <p className="mb-2">
                                    <strong>Location:</strong> {report.location}
                                </p>

                                {/* Priority badge */}
                                <p className="mb-2">
                                    <strong>Priority:</strong>{" "}
                                    <span className={`badge ${
                                        report.priority === "High"
                                            ? "bg-danger"
                                            : report.priority === "Medium"
                                                ? "bg-warning text-dark"
                                                : "bg-success"
                                    }`}>
                                        {report.priority}
                                    </span>
                                </p>

                                {/* Status badge */}
                                <p className="mb-2">
                                    <strong>Status:</strong>{" "}
                                    <span className={`badge ${
                                        report.status === "Pending"
                                            ? "bg-warning text-dark"
                                            : report.status === "In Progress"
                                                ? "bg-primary"
                                                : "bg-success"
                                    }`}>
                                        {report.status}
                                    </span>
                                </p>

                                <p className="mb-2">
                                    <strong>Reported by:</strong> {report.reporter_name}
                                </p>
                                <p className="mb-2">
                                    <strong>Assigned to:</strong> {report.assigned_to_name || "Unassigned"}
                                </p>

                                <p className="card-text report-description">
                                    {report.description}
                                </p>

                                {/* Reported date */}
                                <p className="text-muted small mt-auto mb-0">
                                    Reported {new Intl.RelativeTimeFormat("en", {
                                    numeric: "auto"
                                }).format(
                                    Math.round(
                                        (new Date(report.date_reported) - new Date()) /
                                        (1000 * 60 * 60 * 24)
                                    ),
                                    "day"
                                )}
                                </p>

                                <Link
                                    to={`/reports/${report.id}`}
                                    state={{from: "/all-reports"}}
                                    className="btn custom-btn btn-sm mt-3"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>

                    </div>
                ))}

            </div>

            {/* Empty search results */}
            {filteredReports.length === 0 && (
                <p className="text-center text-muted mt-4">
                    No matching reports found.
                </p>
            )}

        </div>
    );
}

export default AllReports;
