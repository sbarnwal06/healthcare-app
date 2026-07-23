import api from "../api/axios";

const login = async (username, password) => {

    const response = await api.get("/users");
    
    const user = response.data.find((item) => {
        return (
            item.username === username &&
            item.password === password
        );
    });

    return user;
}

export {login};