import api from "../api/axios";

export const getDashboardStats = async () => {

    const [
        doctorsResponse,
        appointmentsResponse,
        usersResponse
    ] = await Promise.all([
        api.get("/doctors"),
        api.get("/appointments"),
        api.get("/users")
    ]);

    const doctors =
        doctorsResponse.data;

    const appointments =
        appointmentsResponse.data;

    const users =
        usersResponse.data;

    const patients =
        users.filter(
            (user) =>
                user.role === "Patient"
        );

    const departments =
        new Set(
            doctors.map(
                (doctor) =>
                    doctor.specialization
            )
        );

    return {
        totalDoctors:
            doctors.length,

        totalAppointments:
            appointments.length,

        totalPatients:
            patients.length,

        totalDepartments:
            departments.size
    };
};