import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const ContextApi = createContext();

export const ContextProvider = ({ children }) => {
    const getToken = localStorage.getItem("AccessToken")
        ? JSON.parse(localStorage.getItem("AccessToken"))
        : null;

    const [token, setToken] = useState(getToken);

    const sendData = {
        token,
        setToken,
    };

    useEffect(() => {
        if (token) {
            localStorage.setItem("AccessToken", JSON.stringify(token));
        } else {
            localStorage.removeItem("AccessToken");
            // setToken(false);
            // toast.error("Invalid Token! Login again");
        }
    }, [token]);

    return <ContextApi.Provider value={sendData}>{children}</ContextApi.Provider>
};


export const useStoreContext = () => {
    const context = useContext(ContextApi);
    return context;
}