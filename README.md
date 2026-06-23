# StarVnt Vendor Booking Dashboard

## Project Overview

The StarVnt Vendor Booking Dashboard is a full-stack web application built to manage vendors, event inquiries, and booking analytics.

The application allows vendors to:

* Login securely
* Manage their profile
* View dashboard analytics
* Manage event inquiries
* Update inquiry status
* Search inquiries
* View booking statistics

---

## Technology Stack

### Frontend

* React.js
* React Router
* Bootstrap 5
* Axios

### Backend

* Django
* Django REST Framework
* JWT Authentication

### Database

* SQLite (Development)

### Deployment

Frontend:

* Vercel

Backend:

* Render

---

## Features

### Authentication System

* Vendor Login
* JWT Authentication
* Protected Routes
* Logout Functionality

---

### Vendor Profile Management

* View Vendor Profile
* Update Vendor Information
* Category Management
* Contact Details

---

### Inquiry Management

* Create Inquiry
* View All Inquiries
* Update Inquiry
* Delete Inquiry
* Search Inquiry
* Status Tracking

Statuses:

* Pending
* Accepted
* Rejected
* Completed

---

### Dashboard Analytics

Dashboard displays:

* Total Inquiries
* Pending Inquiries
* Accepted Inquiries
* Completed Inquiries

---

### Responsive Design

The application is responsive across:

* Desktop
* Tablet
* Mobile Devices

---

## Project Structure

starvnt-project/

backend/

config/

users/

vendors/

inquiries/

dashboard/

manage.py

requirements.txt

Procfile

frontend/

src/

api/

components/

pages/

App.jsx

package.json

README.md

---

## API Endpoints

Authentication:

POST /api/token/

POST /api/token/refresh/

Vendor:

GET /api/vendors/

PUT /api/vendors/{id}/

Inquiries:

GET /api/inquiries/

POST /api/inquiries/

PUT /api/inquiries/{id}/

DELETE /api/inquiries/{id}/

Dashboard:

GET /api/dashboard/stats/

---

## Local Setup

### Backend Setup

```bash
cd backend

pip install -r requirements.txt

python manage.py migrate

python manage.py createsuperuser

python manage.py runserver
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Deployment

### Live Application

Frontend (Vercel):

https://starvnt-vendor-dashboard-mocha.vercel.app

Backend (Render):

https://starvnt-backend.onrender.com

---

### API Base URL

https://starvnt-backend.onrender.com/api/

---

### Admin Panel

https://starvnt-backend.onrender.com/admin/

## GitHub Repository

Repository Link:

https://github.com/Ehteshamnesar/starvnt-vendor-dashboard



## Authentication Flow

1. User enters username and password.
2. Backend verifies credentials.
3. JWT Access Token and Refresh Token are generated.
4. Tokens stored in browser localStorage.
5. Protected API requests use Authorization Header:

```bash
Authorization: Bearer <token>
```

---

## Future Improvements

* Role-based Authentication
* Vendor Registration
* Email Notifications
* File Uploads
* Booking Calendar
* Revenue Analytics

---

## Author

Nesar Ehtesham Akhtar

Project Submission for StarVnt Entertainment Technical Assessment.
