import Navbar from './components/Navbar'
import './App.css'
import Footer from "./components/Footer.jsx";
import {Route, Routes} from "react-router";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import SubmitReport from "./pages/SubmitReport.jsx";
import MyReports from "./pages/MyReports.jsx";
import AllReports from "./pages/AllReports.jsx";
import ReportDetails from "./pages/ReportDetails.jsx";
import Profile from "./pages/Profile.jsx";
import AssignedReports from "./pages/AssignedReports.jsx";

function App() {
    return (
        <div className="app-container">
            <Navbar/>

            <div className="container mt-4">
                <Routes>
                    <Route path="/" element={<Dashboard/>}/>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/submit-report" element={<SubmitReport />} />
                    <Route path="/my-reports" element={<MyReports />} />
                    <Route path="/all-reports" element={<AllReports />} />
                    <Route path="/reports/:id" element={<ReportDetails />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/assigned-reports" element={<AssignedReports />} />
                </Routes>
            </div>

            <Footer/>
        </div>
    )
}

export default App