import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useEffect, useState } from "react";
import { ShoppingCart, User, LogOut, Package, UserCircle, LayoutDashboard } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { fetchUserProfile, clearProfile } from "../../store/slices/profileSlice";

export default function AppNavbar() {
    const { cartItems } = useCart();
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.profile);

    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem("ecomToken");

    useEffect(() => {
        if (token && !user) {
            dispatch(fetchUserProfile());
        }
    }, [token, user, dispatch]);

    const handleLogout = () => {
        localStorage.removeItem("ecomToken");
        dispatch(clearProfile());
        navigate("signin");
    };

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-6 2xl:px-10">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Package className="w-6 h-6 text-brand-600" />
                        Marketplace
                    </Link>

                    <div className="flex items-center gap-6">
                        <Link
                            to="/products"
                            className="text-gray-700 hover:text-brand-600 dark:text-gray-300 dark:hover:text-white transition-colors font-medium"
                        >
                            Products
                        </Link>

                        {token && (
                            <Link
                                to="/orders"
                                className="text-gray-700 hover:text-brand-600 dark:text-gray-300 dark:hover:text-white transition-colors font-medium"
                            >
                                Orders
                            </Link>
                        )}

                        {user && (user.role === "seller" || user.role === "admin") && (
                            <Link
                                to="/seller/products"
                                className="text-gray-700 hover:text-brand-600 dark:text-gray-300 dark:hover:text-white transition-colors font-medium flex items-center gap-1"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                Dashboard
                            </Link>
                        )}

                        <Link
                            to="/cart"
                            className="relative text-gray-700 hover:text-brand-600 dark:text-gray-300 dark:hover:text-white transition-colors"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-brand-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {token && user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-2 text-gray-700 hover:text-brand-600 dark:text-gray-300 dark:hover:text-white transition-colors"
                                >
                                    <UserCircle className="w-6 h-6" />
                                    <span className="font-medium hidden md:block">
                                        {user.firstName ? `${user.firstName} ${user.lastName}` : user.email}
                                    </span>
                                </button>

                                {showDropdown && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-10"
                                            onClick={() => setShowDropdown(false)}
                                        />
                                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-20 border border-gray-200 dark:border-gray-700">
                                            <Link
                                                to="/profile"
                                                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
                                                onClick={() => setShowDropdown(false)}
                                            >
                                                <User className="w-4 h-4" />
                                                Profile
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors w-full text-left"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                Logout
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/signin"
                                className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors font-medium"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
