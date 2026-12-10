import API_BASE_URL from '../api'
import { useEffect, useState } from "react";
import { Link } from "react-router";

function AssignedReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAssignedReports = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/assigned-reports/`,
                    {
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setReports(data);
                } else {
                    setError("Failed to load assigned reports.");
                }

            } catch {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchAssignedReports();
    }, []);

    if (loading) {
        return (
            <div className="container my-5 text-center">
                <p>Loading assigned reports...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container my-5">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <h2 className="mb-2">Assigned to Me</h2>

            <p className="text-muted mb-4">
                View workplace reports assigned to you for follow-up.
            </p>

            {reports.length === 0 ? (
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <i className="bi bi-clipboard-check fs-1 text-muted"></i>
                        <h5 className="mt-3">No Assigned Reports</h5>
                        <p className="text-muted mb-0">
                            You currently have no reports assigned to you.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="row g-4">
                    {reports.map((report) => (
                        <div className="col-md-6 col-lg-4" key={report.id}>
                            <div className="card h-100 shadow-sm border-0">
                                <div className="card-body d-flex flex-column">

                                    <h5 className="card-title">
                                        {report.title}
                                    </h5>

                                    <p className="text-muted small mb-2">
                                        {report.report_type} | {report.category}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Location:</strong> {report.location}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Priority:</strong> {report.priority}
                                    </p>

                                    <p className="mb-3">
                                        <strong>Status:</strong> {report.status}
                                    </p>

                                    <Link
                                        to={`/reports/${report.id}`}
                                        state={{ from: "/assigned-reports" }}
                                        className="btn custom-btn mt-auto"
                                    >
                                        View Details
                                        <i className="bi bi-arrow-right ms-2"></i>
                                    </Link>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AssignedReports;
