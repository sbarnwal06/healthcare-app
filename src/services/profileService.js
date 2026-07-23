import api from "../api/axios";
// Get user by ID
export const getUserById = async (userId) => {
    const response = await api.get(
        `/users/${userId}`
    );
    return response.data;
};

// Update user
export const updateUser = async (
    userId,
    userData
) => {
    const response = await api.patch(
        `/users/${userId}`,
        userData
    );
    return response.data;
};