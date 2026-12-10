# SafeTrack – Workplace Safety Reporting System

SafeTrack is a web-based workplace safety reporting and tracking system designed to help organisations identify, report, manage and monitor potential hazards and actual incidents in the workplace.

The system provides employees with a simple way to submit safety reports while enabling Safety Officers and administrators to manage reports, assign responsibilities and monitor their progress.

**Live Application:** https://safetrack-frontend-ap3a.onrender.com/

**Backend API:** https://safetrack-backend-d5ba.onrender.com/

**GitHub Repository:** https://github.com/Beatricenzoa/SafeTrack

## 1. Project Objectives

- Simplify workplace hazard and incident reporting.
- Improve communication between employees and Safety Officers.
- Support timely follow-up and resolution of reported safety concerns.
- Provide visibility into report statuses and priorities.
- Promote a proactive workplace safety culture.

## 2. Key Features

### User Authentication
- User registration and login.
- Logout functionality.
- Password reset through email.
- User profile viewing and editing.

### Hazard and Incident Reporting
- Submit potential hazards and actual incidents.
- Provide report titles, descriptions and locations.
- Select report categories and priority levels.
- Track report submission dates and statuses.

### Report Management
- View personally submitted reports.
- View reports assigned to an employee.
- Search and filter reports.
- View detailed report information.
- Track report status updates.

### Safety Officer Dashboard
- View all submitted reports.
- Review and manage workplace safety reports.
- Assign reports to employees.
- Update report details, priorities and statuses.
- Delete reports where necessary.
- Monitor report statistics.

### Role-Based Access Control
- Employees can submit reports and view their own reports.
- Employees assigned to reports can update their status only.
- Safety Officers can manage all reports.
- Administrators have management access.

## 3. User Roles

| Role | Permissions |
|---|---|
| Employee | Submit reports, view personal reports and update the status of assigned reports. |
| Safety Officer | View, edit, assign, update and delete reports. |
| Administrator | Administrative access and report management. |

## 4. Technology Stack

### Frontend
- React.js
- Vite
- Bootstrap 5
- Bootstrap Icons
- JavaScript
- HTML and CSS

### Backend
- Python
- Django
- Django REST Framework
- Django CORS Headers
- Gunicorn

### Database
- SQLite – Local development.
- PostgreSQL – Production deployment.

### Deployment and Development Tools
- Render
- Git and GitHub
- PyCharm
- Visual Studio Code
- Node.js and npm

## 5. Project Structure

```text
SafeTrack/
│
├── backend/
│   ├── incidents/
│   ├── safetrack/
│   ├── requirements.txt
│   └── manage.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## 6. Installation and Local Setup

### Prerequisites

Ensure you have the following installed:

- Python
- Node.js and npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Beatricenzoa/SafeTrack.git
cd SafeTrack
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```bash
.venv\Scripts\activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### Step 3: Environment Configuration

Create a `.env` file inside the `backend` directory.

Add the following variables:

```env
DJANGO_SECRET_KEY=your-django-secret-key
DEBUG=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-gmail-app-password
```

Replace the placeholder values with your own credentials.

**Important:** Never upload your `.env` file or expose secret keys, database credentials or email passwords on GitHub.

### Step 4: Database Setup

Local development uses SQLite by default.

Run the migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

### Step 5: Start the Backend Server

```bash
python manage.py runserver
```

The backend will run at:

http://127.0.0.1:8000/

### Step 6: Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

http://localhost:5173/

### Step 7: Frontend API Configuration

The frontend uses `src/api.js` to centralise the backend API URL.

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default API_BASE_URL
```

For local development, the application uses the local Django server by default.

For production, configure the `VITE_API_URL` environment variable with the deployed backend URL.

## 7. Email Configuration

SafeTrack uses email configuration for password reset functionality.

Configure your Gmail account using a Google App Password rather than your normal Gmail password.

Keep all email credentials inside the backend `.env` file or the appropriate production environment variables.

## 8. Database Configuration

SafeTrack uses different databases depending on the environment:

- **Development:** SQLite.
- **Production:** PostgreSQL.

Django database migrations are managed through Django's migration system.

The production database connection is configured using the `DATABASE_URL` environment variable.

## 9. Deployment

SafeTrack is deployed using Render.

### Frontend Deployment

- Service type: Static Site
- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`

### Backend Deployment

- Service type: Web Service
- Root directory: `backend`
- Runtime: Python
- Start command:

```bash
python manage.py migrate && gunicorn safetrack.wsgi:application
```

### Production Environment Variables

Configure the required environment variables in Render rather than committing credentials to GitHub.

Backend environment variables include:

- `DATABASE_URL`
- `DJANGO_SECRET_KEY`
- `DEBUG`
- `EMAIL_HOST_USER`
- `EMAIL_HOST_PASSWORD`
- `ALLOWED_HOSTS`
- `CSRF_TRUSTED_ORIGINS`

The frontend also requires:

```env
VITE_API_URL=https://safetrack-backend-d5ba.onrender.com
```

The backend must allow the deployed frontend origin through its CORS and CSRF trusted-origin settings.

## 10. Future Improvements

Potential enhancements beyond the current MVP include:

- Organisation-specific accounts and subscription packages.
- Department and worksite management.
- Phone and email OTP authentication.
- Additional reporting and analytics features.

These enhancements are planned for future development and are not part of the current MVP.

## 11. Project Status

**Status: MVP Completed – Deployed on Render**

SafeTrack currently provides core workplace hazard and incident reporting, report management, role-based permissions and user account functionality.

The application is deployed with a React frontend, Django REST Framework backend and PostgreSQL production database.

## 12. Author

Developed as a workplace safety reporting and tracking project.

**GitHub:** https://github.com/Beatricenzoa/SafeTrack

**Live Application:** https://safetrack-frontend-ap3a.onrender.com/