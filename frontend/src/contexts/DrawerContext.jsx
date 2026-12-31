import { useState, useContext, createContext } from "react";

const DrawerContext = createContext();

export function DrawerProvider({ children }) {
    const [visible, setVisible] = useState(false)

    const open = () => setVisible(true);
    const close = () => setVisible(false);

    return (
        <DrawerContext.Provider value={{
            visible, open, close
        }}>
            {children}
        </DrawerContext.Provider>
    )
}

export function useDrawer() {
    const context = useContext(DrawerContext);

    if (!context) throw Error(
        "Canot use context without a provider: DrawerContext"
    );

    return context
}