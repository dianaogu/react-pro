import {
    createContext,
    useContext,
} from "react";
import type { AuthContextModel } from "../model/auth.types";

export const AuthContext = createContext<AuthContextModel>({
    token: "",
    refreshToken: "",
    user: "",
    name: "",
    isAuthenticated: false,
    isLoading: false,
    login: () => { },
    logout: () => { },
});

export const useAuth = () => {
    const authContext = useContext(AuthContext);

    if (!authContext) {
        throw new Error("Ошибка");
    }

    return authContext;
};