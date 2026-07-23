import { createContext, useState } from "react";
import { login as loginService } from "../services/authService";
export const AuthContext = createContext();

const AuthProvider = ({children}) =>{
    const [user,setUser] = useState(() =>{
        const storedUser = localStorage.getItem("user");
        return storedUser ? 
         JSON.parse(storedUser):
          null;
    })

    const login = async (username, password) => {
        const user = await loginService(username, password);

        if (!user) {
            return {
                success: false,
                message: "Invalid Email or Password"
            };
        }

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        )
        localStorage.setItem(
            "token",
            "12345678"
        )
        setUser(user)

        return {
            success: true,
            user
        }
    }

    const logout = () =>{
        localStorage.removeItem("user")
        localStorage.removeItem("token");

        setUser(null)
    };

    return(
        <AuthContext.Provider
        value={{
            user,
            login,
            logout
        }} >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider