import { AuthContext } from "@shared/lib/AuthContext";
import {
    useState,
    type ReactNode,
} from "react";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState(localStorage.getItem("token") || "");

    const login = (newToken: string) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                refreshToken: "",
                user: "",
                name: "",
                isAuthenticated: !!token,
                isLoading: false,
                login,
                logout,
            }
            }
        >
            {children}
        </AuthContext.Provider>
    );
};