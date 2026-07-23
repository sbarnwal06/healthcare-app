import api from "../api/axios";


// Get all appointments
// Used by Dashboard/Admin

export const getAppointments = async () => {
    const response = await api.get("/appointments");

    return response.data;
};


// Get appointments of a specific user
// Used by Patient My Appointments

export const getUserAppointments = async (userId) => {
    const response = await api.get(
        `/appointments?userId=${userId}`
    );

    return response.data;
};


// Create appointment

export const createAppointment = async (appointmentData) => {
    const response = await api.post(
        "/appointments",
        appointmentData
    );

    return response.data;
};


// Get appointment by ID

export const getAppointmentById = async (id) => {
    const response = await api.get(
        `/appointments/${id}`
    );

    return response.data;
};


// Cancel appointment

export const cancelAppointment = async (id) => {
    const response = await api.patch(
        `/appointments/${id}`,
        {
            status: "Cancelled"
        }
    );

    return response.data;
};