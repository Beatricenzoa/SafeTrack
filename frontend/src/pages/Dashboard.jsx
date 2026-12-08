import {useLocation, useNavigate} from "react-router";
import {useEffect, useState} from "react";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    const [message, setMessage] = useState(location.state?.message || "");
    useEffect(() => {
        if (location.state?.message) {
            navigate(location.pathname, {
                replace: true,
                state: null
            });
        }
    }, [location, navigate]);
    return (
        <div>
            {message && (
                <div className="alert alert-danger" role="alert">
                    {message}
                </div>
            )}
            <h1>Dashboard</h1>
            <p>Welcome to SafeTrack.</p>
        </div>
    )
}

export default Dashboard