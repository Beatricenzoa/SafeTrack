import API_BASE_URL from '../api'
import {useEffect, useRef, useState} from "react";
import {useNavigate} from "react-router";

function SubmitReport() {
    const [formData, setFormData] = useState({
        title: "",
        report_type: "",
        category: "",
        location: "",
        priority: "Medium",
        description: ""
    })
    const [message, setMessage] = useState("")
    const navigate = useNavigate()
    const formRef = useRef(null)
    const [showReportsButton, setShowReportsButton] = useState(false)
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage("")
            }, 5000)

            return () => clearTimeout(timer)
        }
    }, [message])
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setMessage("")
        setShowReportsButton(false)
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const csrfResponse = await fetch(`${API_BASE_URL}/api/csrf/`, {
                credentials: "include"
            })

            const csrfData = await csrfResponse.json()
            const csrfToken = csrfData.csrfToken

            if (!csrfResponse.ok || !csrfToken) {
                setMessage("Unable to obtain security token. Please try again.")
                return
            }
            if (!csrfToken) {
                alert("Security token not found. Please refresh the page and try again.")
                return
            }
            const response = await fetch(`${API_BASE_URL}/api/reports/`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrfToken
                },
                body: JSON.stringify(formData)
            })


            if (response.ok) {
                setMessage("Report submitted successfully!")
                setShowReportsButton(true)

                setFormData({
                    title: "",
                    report_type: "",
                    category: "",
                    location: "",
                    priority: "Medium",
                    description: ""
                })

                formRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                })

            } else {
                setMessage("Failed to submit report. Please check your details and try again.")
            }
        } catch {
            setMessage("Unable to connect to the server. Please try again.")
        }
    }
    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-7">

                    <div className="card shadow-sm border-0 " ref={formRef}>
                        <div className="card-body p-4">

                            <h3 className="mb-2">Submit a Report</h3>

                            <p className="text-muted mb-4">
                                Report a workplace hazard or incident.
                                Provide the details below.
                            </p>
                            {message && (
                                <div
                                    className={`alert ${message.includes("successfully") ? "alert-success" : "alert-danger"}`}
                                    role="alert">
                                    {message}
                                </div>
                            )}
                            {showReportsButton && (
                                <button
                                    type="button"
                                    className="btn custom-btn mb-3"
                                    onClick={() => navigate("/my-reports")}
                                >
                                    View My Reports
                                </button>
                            )}
                            <form onSubmit={handleSubmit}>


                                {/* Report Title */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Report Title
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="title"
                                        placeholder="Enter report title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {/* Report Type */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Report Type
                                    </label>

                                    <select
                                        className="form-select"
                                        name="report_type"
                                        value={formData.report_type}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select report type
                                        </option>

                                        <option value="Hazard">
                                            Potential Hazard
                                        </option>

                                        <option value="Incident">
                                            Actual Incident
                                        </option>
                                    </select>
                                </div>

                                {/* Category */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Category
                                    </label>

                                    <select
                                        className="form-select"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select category
                                        </option>

                                        <option value="Electrical">
                                            Electrical
                                        </option>

                                        <option value="Slips/Trips/Falls">
                                            Slips/Trips/Falls
                                        </option>

                                        <option value="Equipment/Machinery">
                                            Equipment/Machinery
                                        </option>

                                        <option value="Working at Height">
                                            Working at Height
                                        </option>

                                        <option value="Housekeeping">
                                            Housekeeping
                                        </option>

                                        <option value="Chemical Hazards">
                                            Chemical Hazards
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                </div>
                                {/* Location */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Location
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="location"
                                        placeholder="Enter where the hazard or incident occurred"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                {/* Priority */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Priority
                                    </label>

                                    <select
                                        className="form-select"
                                        name="priority"
                                        value={formData.priority}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                                {/* Description */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Description
                                    </label>

                                    <textarea
                                        className="form-control"
                                        name="description"
                                        rows="4"
                                        placeholder="Describe the hazard or incident in detail..."
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <div className="mt-4">
                                    <button
                                        type="submit"
                                        className="btn custom-btn w-100"
                                    >
                                        Submit Report
                                    </button>
                                </div>

                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default SubmitReport