"use client";
import { createContext, useState, useContext, ReactNode } from "react";
import { ConfigProvider, Layout, theme as antdTheme } from "antd";
import { AppContextType } from "@/utils/types";

const defaultContext: AppContextType = {
    theme: "light",
    isLoggedIn: false, 
    userName: "Guest",
    selectedDepartment: "support",
    toggleTheme: () => {},
    login: () => {},
    logout: () => {},
    setSelectedDepartment: () => {},
};

export const AppContext = createContext<AppContextType>(defaultContext);

export function AppProvider({ children }: { children: ReactNode }) {
    const [ theme, setTheme ] = useState<'light' | 'dark'>(defaultContext.theme);
    const [ isLoggedIn, setIsLoggedIn ] = useState<boolean>(defaultContext.isLoggedIn);
    const [ userName, setUserName ] = useState<string | null>(defaultContext.userName);
    const [ selectedDepartment, setSelectedDepartment ] = useState<string | null>(defaultContext.selectedDepartment);

    const toggleTheme = () => {
        setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
        console.log("Change theme to:", theme)
    };

    const login = (name: string) => {
        setIsLoggedIn(true);
        setUserName(name);
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUserName(null);
    };

    const contextValue = {
        theme,
        isLoggedIn,
        userName,
        selectedDepartment,
        toggleTheme,
        login,
        logout,
        setSelectedDepartment,
    };

    const algorithm = theme === 'dark' 
        ? antdTheme.darkAlgorithm 
        : antdTheme.defaultAlgorithm;
    
    const antdThemeConfig = {
        algorithm: algorithm,
        token: {
            // colorPrimary: theme === "light" ? "#f9f8f6" : "#44444e", 
                                            // White     // Gray
            // colorBgBase: theme === "light" ? "#eee9e3" : "#37363e", 
                                            // Cream     // Dark gray
        },
        components: {
            Layout: {
                bodyBg: theme === "light" ? "#f9f8f6" : "#44444e",
                headerBg: "transparent",
                siderBg: theme === "light" ? "#eee9e3" : "#37363e"
            },
            Menu: {
                itemBg: "", 
                itemSelectedBg: theme === "light" ? "#d6caba" : "#1e1d21",                 
                itemSelectedColor: theme === "light" ? "#705b5a" : "#f9f8f6", 
                                                       // Brown     // White
                activeBarBorderWidth: 0
            },
            Card: {
                colorBgContainer: theme === "light" ? "white" : "#37363e"  
            },
            Button: {
                defaultColor: theme === "light" ? "#705b5a" : "#f9f8f6"
            }
        }
    };


    return (
        <AppContext.Provider value={contextValue}>
            <ConfigProvider theme={antdThemeConfig}> 
                { children }
            </ConfigProvider>
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
