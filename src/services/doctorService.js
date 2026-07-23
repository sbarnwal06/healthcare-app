import api from "../api/axios";

export const getDoctors = async () => {

    const response = await api.get("/doctors");

    return response.data;

};

export const getDoctorById = async (id) => {

    const response = await api.get(`/doctors/${id}`);

    return response.data;

};

export const searchDoctors = async (keyword) => {

    const response = await api.get(`/doctors?name_like=${keyword}`);

    return response.data;

};

export const filterDoctors = async (specialization) => {

    const response = await api.get(
        `/doctors?specialization=${specialization}`
    );

    return response.data;

};