import React, { createContext, useEffect, useState } from "react";
import { API_PATHS } from "../utils/apiPaths";
import axiosInstance from "../utils/axiosInstanse";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);

    const updateUser = (userData) => {
        setUser(userData);
    };

    const clearUser = () => {
        setUser(null);
        localStorage.removeItem("token");
    };

    // ✅ Auto restore user on refresh
    useEffect(() => {
        const checkUser = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setLoadingUser(false);
                return;
            }

            try {
                const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER_INFO);
                setUser(response.data.user);
            } catch (err) {
                clearUser();
            } finally {
                setLoadingUser(false);
            }
        };

        checkUser();
    }, []);

    return (
        <UserContext.Provider value={{ user, updateUser, clearUser, loadingUser }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;