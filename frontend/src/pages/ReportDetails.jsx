import {useEffect, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router";

function ReportDetails() {
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
    const [statusUpdate, setStatusUpdate] = useState("");
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isSafetyOfficer, setIsSafetyOfficer] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentUserId, setCurrentUserId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        report_type: "",
        category: "",
        location: "",
        priority: "",
        description: "",
        status: ""
    });

    const [updateError, setUpdateError] = useState("");
    const [employees, setEmployees] = useState([]);
    const [assignedTo, setAssignedTo] = useState("");
    const [assignError, setAssignError] = useState("");

    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await fetch(
                    `http://localhost:8000/api/reports/${id}/`,
                    {credentials: "include"}
                );

                const data = await response.json();

                if (response.ok) {
                    setReport(data);
                    setAssignedTo(data.assigned_to ? String(data.assigned_to) : "");

                    setFormData({
                        title: data.title,
                        report_type: data.report_type,
                        category: data.category,
                        location: data.location,
                        priority: data.priority,
                        description: data.description,
                        status: data.status
                    });
                } else {
                    setError("Failed to retrieve report details.");
                }

            } catch {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchReport();
    }, [id]);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8000/api/user/",
                    {credentials: "include"}
                );

                if (response.ok) {
                    const data = await response.json();
                    setCurrentUserId(data.id);
                    setIsSafetyOfficer(data.is_safety_officer);

                    if (data.is_safety_officer) {
                        const employeeResponse = await fetch(
                            "http://localhost:8000/api/employees/",
                            {credentials: "include"}
                        );

                        const employeeData = await employeeResponse.json();

                        if (employeeResponse.ok) {
                            setEmployees(employeeData);
                        }
                    }
                }

            } catch {
                console.log("Unable to retrieve user details.");
            }
        };

        fetchUser();
    }, []);

    const handleUpdate = async () => {
        setUpdateError("");

        try {
            await fetch("http://localhost:8000/api/csrf/", {
                credentials: "include"
            });

            const csrfToken = document.cookie
                .split("; ")
                .find(row => row.startsWith("csrftoken="))
                ?.split("=")[1];

            if (!csrfToken) {
                setUpdateError("Unable to verify your request. Please refresh the page and try again.");
                return;
            }

            const response = await fetch(
                `http://localhost:8000/api/reports/${id}/update/`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": csrfToken
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (response.ok) {
                setReport(data);
                setIsEditing(false);
            } else {
                setUpdateError("Failed to update report.");
            }

        } catch {
            setUpdateError("Unable to connect to the server. Please try again.");
        }
    };

    const handleAssign = async () => {
        setAssignError("");

        try {
            await fetch("http://localhost:8000/api/csrf/", {
                credentials: "include"
            });

            const csrfToken = document.cookie
                .split("; ")
                .find(row => row.startsWith("csrftoken="))
                ?.split("=")[1];

            if (!csrfToken) {
                setAssignError("Unable to verify your request. Please refresh the page and try again.");
                return;
            }

            const response = await fetch(
                `http://localhost:8000/api/reports/${id}/update/`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": csrfToken
                    },
                    body: JSON.stringify({
                        assigned_to: assignedTo || null
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setReport(data);
                setAssignedTo(data.assigned_to ? String(data.assigned_to) : "");
            } else {
                setAssignError("Failed to assign report.");
            }

        } catch {
            setAssignError("Unable to connect to the server.");
        }
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this report?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await fetch("http://localhost:8000/api/csrf/", {
                credentials: "include"
            });

            const csrfToken = document.cookie
                .split("; ")
                .find(row => row.startsWith("csrftoken="))
                ?.split("=")[1];

            const response = await fetch(
                `http://localhost:8000/api/reports/${id}/delete/`,
                {
                    method: "DELETE",
                    credentials: "include",
                    headers: {
                        "X-CSRFToken": csrfToken
                    }
                }
            );

            if (response.ok) {
                navigate(location.state?.from || "/my-reports");
            } else {
                alert("Failed to delete report.");
            }

        } catch {
            alert("Unable to connect to the server.");
        }
    };
    const handleStatusUpdate = async () => {
        setUpdateError("");

        try {
            await fetch("http://localhost:8000/api/csrf/", {
                credentials: "include"
            });

            const csrfToken = document.cookie
                .split("; ")
                .find(row => row.startsWith("csrftoken="))
                ?.split("=")[1];

            if (!csrfToken) {
                setUpdateError("Unable to verify your request. Please refresh the page.");
                return;
            }

            const response = await fetch(
                `http://localhost:8000/api/reports/${id}/update/`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": csrfToken
                    },
                    body: JSON.stringify({
                        status: statusUpdate
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setReport(data);
                setIsUpdatingStatus(false);
                setUpdateError("");
            } else {
                setUpdateError(
                    data.error || "Failed to update report status."
                );
            }

        } catch {
            setUpdateError("Unable to connect to the server.");
        }
    };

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

                    {isEditing ? (
                        <div>
                            <h3 className="mb-4">Edit Report</h3>

                            {updateError && (
                                <div className="alert alert-danger" role="alert">
                                    {updateError}
                                </div>
                            )}

                            <div className="mb-3">
                                <label className="form-label">Report Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.title}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        title: e.target.value
                                    })}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Report Type</label>
                                <select
                                    className="form-select"
                                    value={formData.report_type}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        report_type: e.target.value
                                    })}
                                >
                                    <option value="Hazard">Potential Hazard</option>
                                    <option value="Incident">Actual Incident</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Category</label>
                                <select
                                    className="form-select"
                                    value={formData.category}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        category: e.target.value
                                    })}
                                >
                                    <option value="Electrical">Electrical</option>
                                    <option value="Slips/Trips/Falls">Slips/Trips/Falls</option>
                                    <option value="Equipment/Machinery">Equipment/Machinery</option>
                                    <option value="Working at Height">Working at Height</option>
                                    <option value="Housekeeping">Housekeeping</option>
                                    <option value="Chemical Hazards">Chemical Hazards</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Location</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.location}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        location: e.target.value
                                    })}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Priority</label>
                                <select
                                    className="form-select"
                                    value={formData.priority}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        priority: e.target.value
                                    })}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Report Status</label>
                                <select
                                    className="form-select"
                                    value={formData.status}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        status: e.target.value
                                    })}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    value={formData.description}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        description: e.target.value
                                    })}
                                />
                            </div>

                            <button
                                type="button"
                                className="btn custom-btn me-2"
                                onClick={handleUpdate}
                            >
                                <i className="bi bi-check-circle me-2"></i>
                                Save Changes
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => {
                                    setIsEditing(false);
                                    setFormData({
                                        title: report.title,
                                        report_type: report.report_type,
                                        category: report.category,
                                        location: report.location,
                                        priority: report.priority,
                                        description: report.description,
                                        status: report.status
                                    });
                                }}
                            >
                                Cancel
                            </button>
                        </div>

                    ) : isUpdatingStatus ? (

                        <div>
                            <h3 className="mb-4">Update Report Status</h3>

                            {updateError && (
                                <div className="alert alert-danger" role="alert">
                                    {updateError}
                                </div>
                            )}

                            <div className="mb-3">
                                <label className="form-label">Report Status</label>

                                <select
                                    className="form-select"
                                    value={statusUpdate}
                                    onChange={(e) => setStatusUpdate(e.target.value)}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>

                            <button
                                type="button"
                                className="btn custom-btn me-2"
                                onClick={handleStatusUpdate}
                            >
                                <i className="bi bi-check-circle me-2"></i>
                                Save Status
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => {
                                    setIsUpdatingStatus(false);
                                    setUpdateError("");
                                }}
                            >
                                Cancel
                            </button>
                        </div>

                    ) : (

                        <div>
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h2 className="mb-0">{report.title}</h2>

                                {isSafetyOfficer && (
                                    <div className="dropdown">
                                        <button
                                            className="btn custom-btn dropdown-toggle"
                                            type="button"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                        >
                                            <i className="bi bi-gear me-2"></i>
                                            Actions
                                        </button>

                                        <ul className="dropdown-menu dropdown-menu-end">
                                            <li>
                                                <button
                                                    className="dropdown-item"
                                                    onClick={() => setIsEditing(true)}
                                                >
                                                    <i className="bi bi-pencil me-2"></i>
                                                    Edit Report
                                                </button>
                                            </li>

                                            <li>
                                                <button
                                                    className="dropdown-item text-danger"
                                                    onClick={handleDelete}
                                                >
                                                    <i className="bi bi-trash me-2"></i>
                                                    Delete Report
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                                {!isSafetyOfficer && report.assigned_to === currentUserId && (
                                    <button
                                        type="button"
                                        className="btn custom-btn"
                                        onClick={() => {
                                            setStatusUpdate(report.status);
                                            setIsUpdatingStatus(true);
                                        }}
                                    >
                                        <i className="bi bi-pencil me-2"></i>
                                        Update Status
                                    </button>
                                )}
                            </div>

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

                            {isSafetyOfficer && (
                                <div className="mt-4 mb-4">
                                    <hr/>

                                    <h5 className="mb-2">
                                        <i className="bi bi-person-check me-2"></i>
                                        Report Assignment
                                    </h5>

                                    <p className="text-muted small mb-3">
                                        Assign an employee to follow up this report.
                                    </p>

                                    <div className="row g-2 align-items-end">
                                        <div className="col-md-8">
                                            <label className="form-label">
                                                Assigned Employee
                                            </label>

                                            <select
                                                className="form-select"
                                                value={assignedTo}
                                                onChange={(e) => setAssignedTo(e.target.value)}
                                            >
                                                <option value="">Unassigned</option>

                                                {employees
                                                    .filter(employee => employee.id !== report.reporter)
                                                    .map(employee => (
                                                        <option key={employee.id} value={employee.id}>
                                                            {employee.first_name} {employee.last_name} ({employee.username})
                                                        </option>
                                                    ))
                                                }
                                            </select>
                                        </div>

                                        <div className="col-md-4">
                                            <button
                                                type="button"
                                                className="btn custom-btn w-100"
                                                onClick={handleAssign}
                                            >
                                                <i className="bi bi-person-check me-2"></i>
                                                Assign Employee
                                            </button>
                                        </div>
                                    </div>

                                    {assignError && (
                                        <div className="alert alert-danger mt-3 mb-0" role="alert">
                                            {assignError}
                                        </div>
                                    )}
                                </div>
                            )}

                            <hr/>

                            <h5>Description</h5>
                            <p>{report.description}</p>
                        </div>
                    )}

                    <button
                        type="button"
                        className="btn custom-btn mt-3"
                        onClick={() => navigate(location.state?.from || "/my-reports")}
                    >
                        <i className="bi bi-arrow-left me-2"></i>
                        Back to My Reports
                    </button>

                </div>

            </div>
        </div>
    )
        ;
}

export default ReportDetails;
