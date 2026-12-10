import API_BASE_URL from './api'
import {useEffect, useState} from 'react'
import {Route, Routes, Navigate} from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer.jsx'
import './App.css'

import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import SubmitReport from './pages/SubmitReport.jsx'
import MyReports from './pages/MyReports.jsx'
import AllReports from './pages/AllReports.jsx'
import ReportDetails from './pages/ReportDetails.jsx'
import Profile from './pages/Profile.jsx'
import AssignedReports from './pages/AssignedReports.jsx'


function ProtectedRoute({children}) {
    const [authenticated, setAuthenticated] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        fetch(`${API_BASE_URL}/api/user/`, {
            credentials: 'include'
        })
            .then(response => {
                if (response.ok) {
                    setAuthenticated(true)
                } else {
                    setAuthenticated(false)
                }
            })
            .catch(() => {
                setError(true)
            })
    }, [])

    if (error) {
        return (<p className="text-center mt-5">
            Unable to connect to the server. Please try again.
        </p>)
    }

    if (authenticated === null) {
        return (<p className="text-center mt-5">
            Checking authentication...
        </p>)
    }

    if (!authenticated) {
        return <Navigate to="/login" replace/>
    }

    return children
}


function App() {
    return (<div className="app-container">
        <Navbar/>

        <div className="container mt-4">
            <Routes>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>

                <Route path="/" element={<ProtectedRoute>
                    <Dashboard/>
                </ProtectedRoute>}/>

                <Route path="/submit-report" element={<ProtectedRoute>
                    <SubmitReport/>
                </ProtectedRoute>}/>

                <Route path="/my-reports" element={<ProtectedRoute>
                    <MyReports/>
                </ProtectedRoute>}/>

                <Route path="/all-reports" element={<ProtectedRoute>
                    <AllReports/>
                </ProtectedRoute>}/>

                <Route path="/reports/:id" element={<ProtectedRoute>
                    <ReportDetails/>
                </ProtectedRoute>}/>

                <Route path="/profile" element={<ProtectedRoute>
                    <Profile/>
                </ProtectedRoute>}/>

                <Route path="/assigned-reports" element={<ProtectedRoute>
                    <AssignedReports/>
                </ProtectedRoute>}/>
            </Routes>
        </div>

        <Footer/>
    </div>)
}

export default App
