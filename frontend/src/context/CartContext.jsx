import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState({ items: [] });

    const loadCart = async () => {
        if (!user) {
            setCart({ items: [] });
            return;
        }

        try {
            const res = await api.get("/cart");
            setCart(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        loadCart();
    }, [user]);

    return (
        <CartContext.Provider value={{ cart, setCart, loadCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);