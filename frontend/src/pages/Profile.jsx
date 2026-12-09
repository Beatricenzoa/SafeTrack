
import { useEffect, useState } from "react";
import "./profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: ""
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8000/api/user/",
                    { credentials: "include" }
                );

                const data = await response.json();

                if (response.ok) {
                    setUser(data);
                    setFormData({
                        first_name: data.first_name || "",
                        last_name: data.last_name || "",
                        email: data.email || ""
                    });
                } else {
                    setError(data.detail || "Failed to load profile.");
                }
            } catch (error) {
                setError("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleEdit = () => {
        setFormData({
            first_name: user.first_name || "",
            last_name: user.last_name || "",
            email: user.email || ""
        });

        setError("");
        setSuccess("");
        setIsEditing(true);
    };

    const handleCancel = () => {
        setFormData({
            first_name: user.first_name || "",
            last_name: user.last_name || "",
            email: user.email || ""
        });

        setError("");
        setIsEditing(false);
    };

    const handleSave = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.first_name.trim() || !formData.last_name.trim()) {
            setError("Please enter your first name and last name.");
            return;
        }

        if (!formData.email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        setSaving(true);

        try {
            // Request a CSRF cookie before updating the profile.
            await fetch("http://localhost:8000/api/csrf/", {
                credentials: "include"
            });

            const csrfToken = document.cookie
                .split("; ")
                .find((row) => row.startsWith("csrftoken="))
                ?.split("=")[1];

            if (!csrfToken) {
                setError("Unable to verify your request. Please refresh the page.");
                return;
            }

            const response = await fetch(
                "http://localhost:8000/api/user/",
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": csrfToken
                    },
                    body: JSON.stringify({
                        first_name: formData.first_name.trim(),
                        last_name: formData.last_name.trim(),
                        email: formData.email.trim()
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setUser(data);
                setFormData({
                    first_name: data.first_name || "",
                    last_name: data.last_name || "",
                    email: data.email || ""
                });

                setIsEditing(false);
                setSuccess("Your profile has been updated successfully.");
            } else {
                setError(
                    data.error ||
                    data.detail ||
                    "Failed to update your profile."
                );
            }
        } catch (error) {
            setError("Unable to connect to the server.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-loading">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Loading your profile...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="profile-page">
                <div className="profile-alert profile-alert-error">
                    {error || "Profile information could not be loaded."}
                </div>
            </div>
        );
    }

    const initials = (
        (user.first_name?.charAt(0) || "") +
        (user.last_name?.charAt(0) || "")
    ).toUpperCase() || "U";

    return (
        <div className="profile-page">

            {/* Profile Banner */}
            <section className="profile-banner">
                <div className="profile-banner-content">
                    <div className="profile-avatar">
                        {initials}
                    </div>

                    <div className="profile-banner-info">
                        <h1>
                            {user.first_name} {user.last_name}
                        </h1>

                        <span className="profile-role">
                            <i className="bi bi-shield-check"></i>
                            {user.is_safety_officer
                                ? "Safety Officer"
                                : "Employee"}
                        </span>
                    </div>
                </div>

                <div className="profile-banner-decoration"></div>
            </section>

            {/* Profile Information */}
            <section className="profile-card">

                <div className="profile-card-header">
                    <div>
                        <h2>
                            <i className="bi bi-person-circle"></i>
                            My Profile
                        </h2>
                        <p>View and manage your account information.</p>
                    </div>

                    {!isEditing && (
                        <button
                            type="button"
                            className="profile-edit-button"
                            onClick={handleEdit}
                        >
                            <i className="bi bi-pencil-square"></i>
                            Edit Profile
                        </button>
                    )}
                </div>

                {success && (
                    <div className="profile-alert profile-alert-success">
                        <i className="bi bi-check-circle-fill"></i>
                        {success}
                    </div>
                )}

                {error && (
                    <div className="profile-alert profile-alert-error">
                        <i className="bi bi-exclamation-circle-fill"></i>
                        {error}
                    </div>
                )}

                {/* Personal and Account Information */}
                <div className="profile-information">

                    <div className="profile-information-section">
                        <h3>Personal Information</h3>

                        <div className="profile-detail">
                            <span>First Name</span>
                            <strong>{user.first_name || "Not provided"}</strong>
                        </div>

                        <div className="profile-detail">
                            <span>Last Name</span>
                            <strong>{user.last_name || "Not provided"}</strong>
                        </div>

                        <div className="profile-detail">
                            <span>Email Address</span>
                            <strong>{user.email || "Not provided"}</strong>
                        </div>
                    </div>

                    <div className="profile-information-section">
                        <h3>Account Information</h3>

                        <div className="profile-detail">
                            <span>Username</span>
                            <strong>{user.username}</strong>
                        </div>

                        <div className="profile-detail">
                            <span>Account Role</span>
                            <strong>
                                {user.is_safety_officer
                                    ? "Safety Officer"
                                    : "Employee"}
                            </strong>
                        </div>
                    </div>

                </div>

                {/* Edit Form */}
                {isEditing && (
                    <form
                        className="profile-edit-form"
                        onSubmit={handleSave}
                    >
                        <div className="profile-form-heading">
                            <i className="bi bi-pencil-square"></i>
                            <h3>Edit Profile</h3>
                        </div>

                        <div className="profile-form-fields">

                            <div className="profile-form-group">
                                <label htmlFor="first_name">
                                    First Name <span>*</span>
                                </label>
                                <input
                                    id="first_name"
                                    type="text"
                                    name="first_name"
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-form-group">
                                <label htmlFor="last_name">
                                    Last Name <span>*</span>
                                </label>
                                <input
                                    id="last_name"
                                    type="text"
                                    name="last_name"
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-form-group">
                                <label htmlFor="email">
                                    Email Address <span>*</span>
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="profile-form-actions">
                            <button
                                type="submit"
                                className="profile-save-button"
                                disabled={saving}
                            >
                                <i className="bi bi-save"></i>
                                {saving ? "Saving..." : "Save Changes"}
                            </button>

                            <button
                                type="button"
                                className="profile-cancel-button"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                <i className="bi bi-x-lg"></i>
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

            </section>
        </div>
    );
}

export default Profile;
