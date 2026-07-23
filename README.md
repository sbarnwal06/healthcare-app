# Healthcare Portal

A healthcare portal built with React and Vite.

The application allows patients to:

- Login
- View their dashboard
- Browse doctors
- Search and filter doctors
- View doctor details
- Book appointments
- View their appointments
- Cancel appointments
- Manage their profile

## Tech Stack

- React
- Vite
- React Router DOM
- JavaScript
- CSS
- Axios
- JSON Server

## Project Structure

src/
├── components/
├── context/
├── hooks/
├── layouts/
├── pages/
├── routes/
├── services/
├── App.jsx
└── main.jsx

## Application Flow

Login
↓
Dashboard
↓
Doctors
↓
Doctor Details
↓
Book Appointment
↓
My Appointments

## Pages

### Login

Users can log in using their username and password.

### Dashboard

The patient dashboard displays:

- My Appointments
- Upcoming Appointments
- Completed Appointments
- Cancelled Appointments
- Recent Appointments

### Doctors

Users can:

- View doctors
- Search doctors
- Filter doctors by specialization
- View doctor details

### Book Appointment

Users can book an appointment by selecting:

- Date
- Time
- Symptoms

### My Appointments

Users can:

- View their appointments
- Check appointment status
- Cancel appointments

### Profile

Users can:

- View profile details
- Edit their name
- Update their phone number

## Reusable Components

The project contains reusable components such as:

- Navbar
- Sidebar
- Card
- StatCard
- Table
- Button
- SearchBar
- Select
- Badge
- Avatar
- Loader
- EmptyState

## API

The project uses JSON Server as a mock backend.

### Users

GET /users

GET /users/:id

PATCH /users/:id

### Doctors

GET /doctors

GET /doctors/:id

### Appointments

GET /appointments

POST /appointments

PATCH /appointments/:id

DELETE /appointments/:id

## Installation

Install dependencies:

npm install

Start the JSON Server:

npm run server

Start the React application:

npm run dev

## Patient Data Filtering

Each appointment is associated with a user using `userId`.

Only the logged-in user's appointments are displayed:

```js
const userAppointments = appointmentData.filter(
    (appointment) =>
        appointment.userId === user?.id
);