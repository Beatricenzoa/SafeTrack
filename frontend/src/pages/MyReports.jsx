import API_BASE_URL from '../api'

import {useEffect, useState} from "react";
import {Link} from "react-router";

function MyReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/my-reports/`, {
                    credentials: "include"
                });

                const data = await response.json();

                if (response.ok) {
                    setReports(data);
                } else {
                    setError("Failed to retrieve your reports.");
                }

            } catch {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    // Filter reports based on search input, status and report-type
    const filteredReports = reports.filter(report => (report.title.toLowerCase().includes(searchTerm.toLowerCase()) || report.location.toLowerCase().includes(searchTerm.toLowerCase()) || report.category.toLowerCase().includes(searchTerm.toLowerCase())) && (statusFilter === "All" || report.status === statusFilter) && (typeFilter === "All" || report.report_type === typeFilter))

    return (<div className="container my-5">
        <h1>My Reports</h1>
        <p>View the hazards and incidents you have reported.</p>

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
            {/* Status Filter */}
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

            {/* Report Type Filter */}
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

        {/* Loading message */}
        {loading && <p>Loading your reports...</p>}

        {/* Error message */}
        {error && (<div className="alert alert-danger">
            {error}
        </div>)}

        {/* Report cards */}
        {!loading && !error && (<div className="row g-4">
            {filteredReports.length > 0 ? (filteredReports.map(report => (
                <div className="col-md-6 col-lg-4" key={report.id}>
                    <div className="card h-100 shadow-sm border-0 d-flex flex-column">
                        <div className="card-body  d-flex flex-column">

                            <h5 className="card-title mb-3">
                                {report.title}
                            </h5>

                            <p className="text-muted mb-2">
                                {report.report_type === "Hazard" ? "Potential Hazard" : "Actual Incident"}
                            </p>

                            <p className="mb-2">
                                <strong>Category:</strong> {report.category}
                            </p>

                            <p className="mb-2">
                                <strong>Location:</strong> {report.location}
                            </p>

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

                            <p className="card-text report-description text-muted mt-3">
                                {report.description}
                            </p>

                            <p className="text-muted small mt-auto mb-0">
                                Reported {new Intl.RelativeTimeFormat("en", {
                                numeric: "auto"
                            }).format(Math.round((new Date(report.date_reported) - new Date()) / (1000 * 60 * 60 * 24)), "day")}
                            </p>
                            <Link
                                to={`/reports/${report.id}`}
                                className="btn custom-btn btn-sm mt-3 "
                            >
                                View Details
                            </Link>

                        </div>
                    </div>
                </div>))) : (
                <div className="col-12 text-center mt-4">
                    {reports.length === 0 ? (
                        <>
                            <p className="text-muted">
                                You haven't submitted any reports yet.
                            </p>
                            <Link to="/submit-report" className="btn custom-btn">
                                Submit a Report
                            </Link>
                        </>
                    ) : (
                        <p className="text-muted">
                            No matching reports found.
                        </p>
                    )}
                </div>
            )}
        </div>)}
    </div>);
}

export default MyReports;
