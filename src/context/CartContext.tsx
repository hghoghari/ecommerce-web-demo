import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
    useCallback,
    useMemo,
} from "react";
import {
    getCart,
    addToCart as apiAddToCart,
    removeFromCart as apiRemoveFromCart,
    updateCartItem as apiUpdateCartItem,
    clearCart as apiClearCart,
} from "../service/apis/CartService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export interface CartItem {
    id: string;              // cart-item id
    userId: string;
    productId: string;
    quantity: number;
    addedAt: string;

    product: {
        id: string;
        name: string;
        price: number;
        images: string[];
        stock: number;
    };

    image?: string;
}

interface CartContextType {
    cartItems: CartItem[];
    cartCount: number;
    addToCart: (productId: string, quantity: number) => Promise<void>;
    removeFromCart: (productId: string) => Promise<void>;
    updateQuantity: (productId: string, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
    refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const navigate = useNavigate();

    const refreshCart = useCallback(async () => {
        try {
            const token = localStorage.getItem("ecomToken");
            if (!token) {
                navigate("/signin");
                return;
            }

            const response: any = await getCart();
            if (response?.success) {
                const items = response.data.items || [];

                const mappedItems: CartItem[] = items.map((item: any) => ({
                    ...item,
                    image: item.product?.images?.[0] || undefined,
                }));

                setCartItems(mappedItems);
            }
        } catch (error: any) {
            console.error("Failed to fetch cart:", error);

            // Token expired
            if (error?.response?.status === 401) {
                localStorage.removeItem("ecomToken");
                navigate("/signin");
            }
        }
    }, [navigate]);

    useEffect(() => {
        refreshCart();
    }, [refreshCart]);

    const addToCart = useCallback(
        async (productId: string, quantity: number) => {
            try {
                await apiAddToCart(productId, quantity);
                toast.success("Added to cart");
                refreshCart();
            } catch (error) {
                console.error("Failed to add to cart:", error);
                toast.error("Failed to add to cart");
            }
        },
        [refreshCart]
    );

    const removeFromCart = useCallback(
        async (productId: string) => {
            try {
                await apiRemoveFromCart(productId);
                toast.success("Removed from cart");
                refreshCart();
            } catch (error) {
                console.error("Failed to remove from cart:", error);
                toast.error("Failed to remove from cart");
            }
        },
        [refreshCart]
    );

    const updateQuantity = useCallback(
        async (productId: string, quantity: number) => {
            try {
                await apiUpdateCartItem(productId, quantity);
                refreshCart();
            } catch (error) {
                console.error("Failed to update cart item:", error);
                toast.error("Failed to update cart");
            }
        },
        [refreshCart]
    );

    const clearCart = useCallback(async () => {
        try {
            await apiClearCart();
            setCartItems([]);
            toast.success("Cart cleared");
        } catch (error) {
            console.error("Failed to clear cart:", error);
            toast.error("Failed to clear cart");
        }
    }, []);

    const contextValue = useMemo(
        () => ({
            cartItems,
            cartCount: cartItems.reduce(
                (total, item) => total + item.quantity,
                0
            ),
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            refreshCart,
        }),
        [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, refreshCart]
    );

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};
