import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Profile from "./pages/Profile/Profile";
import Dashboard from "./pages/Dashboard/Dashboard";
import DoctorDetails from "./pages/DoctorDetails/DoctorDetails";
import Doctors from "./pages/Doctors/Doctors";
import NotFound from "./pages/NotFound/NotFound";
import ProtectedRoute from "./routes/ProtectedRoute";
import MainLayout from "./layouts/ MainLayout";
import BookAppointment from "./pages/Appointments/BookAppointments";
import MyAppointments from "./pages/Appointments/MyAppointments";
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login />}
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route
            path="/profile"
            element={<Profile />}
          />
          <Route
            path="/dashboard"
            element={
              <Dashboard />
            }
          />
          <Route
            path="/appointments"
            element={<MyAppointments />}
          />
          <Route
            path="/appointments/book/:doctorId"
            element={<BookAppointment />}
          />
          <Route
            path="/doctor/:id"
            element={<DoctorDetails />}
          />
          <Route
            path="/doctors"
            element={<Doctors />}
          />
        </Route>
      </Route>
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>

  );
}

export default App;