"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface LoadingContextType {
    isLoading: boolean;
    setIsLoading: (value: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

let startLoadingGlobal: () => void = () => { };
let stopLoadingGlobal: () => void = () => { };

export function LoadingProvider({ children }: { children: ReactNode }) {
    const [isLoading, setIsLoading] = useState(false);

    startLoadingGlobal = () => setIsLoading(true);
    stopLoadingGlobal = () => setIsLoading(false);

    return (
        <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
            {children}
        </LoadingContext.Provider>
    );
}

export function useLoadingInternal() {
    const context = useContext(LoadingContext);
    return context;
}

// 🚀 LAS FUNCIONES QUE VAS A USAR EN TODOS LADOS:
export const startLoading = () => startLoadingGlobal();
export const stopLoading = () => stopLoadingGlobal();