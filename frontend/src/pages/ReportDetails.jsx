import {useEffect, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router";


function ReportDetails() {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/reports/${id}/`, {
                    credentials: "include"
                });

                const data = await response.json();

                if (response.ok) {
                    setReport(data);
                } else {
                    setError("Failed to retrieve report details.");
                }

            } catch (error) {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchReport();
    }, [id]);
    if (loading) {
        return <p className="text-center mt-5">Loading report details...</p>;
    }

    if (error) {
        return <p className="alert alert-danger">{error}</p>;
    }
    if (!report) {
        return <p className="text-center mt-5">Report not found.</p>;
    }

    return (
        <div className="container my-5">
            <div className="card shadow-sm border-0">
                <div className="card-body p-4">

                    <h2 className="mb-4">{report.title}</h2>

                    <p>
                        <strong>Report Type:</strong> {report.report_type}
                    </p>

                    <p>
                        <strong>Category:</strong> {report.category}
                    </p>

                    <p>
                        <strong>Location:</strong> {report.location}
                    </p>

                    <p>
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

                    <p>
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

                    <hr/>

                    <h5>Description</h5>
                    <p>{report.description}</p>

                    <hr/>

                    <p>
                        <strong>Reported By:</strong> {report.reporter_name}
                    </p>

                    Reported {new Intl.RelativeTimeFormat("en", {
                    numeric: "auto"
                }).format(
                    Math.round(
                        (new Date(report.date_reported) - new Date()) /
                        (1000 * 60 * 60 * 24)
                    ),
                    "day"
                )}

                    <p>
                        <strong>Last Updated:</strong>{" "}
                        {new Date(report.updated_at).toLocaleString()}
                    </p>

                </div>
            </div>
            <button
                type="button"
                className="btn custom-btn mt-3"
                onClick={() => navigate(location.state?.from || "/my-reports")}
            >
                <i className="bi bi-arrow-left me-2"></i>
                Back to My Reports
            </button>
        </div>
    )
}

export default ReportDetails;