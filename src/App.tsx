import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import AppLayout from "./layout/AppLayout";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Profile from "./pages/Profile";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import ProductManagement from "./pages/ProductManagement";
import ProductForm from "./pages/ProductForm";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { HelmetProvider } from "react-helmet-async";
import { useSelector } from "react-redux";
import { RootState } from "./store/store";

// PublicRoute → allows signin/signup only when NOT logged in
function PublicRoute({ children }: { children: React.ReactNode }) {
    const token = localStorage.getItem("ecomToken");
    const user = useSelector((state: RootState) => state.profile.user);

    console.log("user", user);
    console.log("token", token);

    // Redirect only if both token & user exist
    if (token && user) {
        return <Navigate to="/products" replace />;
    }

    return <>{children}</>;
}

function App() {
    return (
        <HelmetProvider>
            <BrowserRouter>
                <CartProvider>
                    <Routes>

                        {/* AUTH ROUTES */}
                        <Route
                            path="/signin"
                            element={
                                <PublicRoute>
                                    <SignIn />
                                </PublicRoute>
                            }
                        />
                        <Route
                            path="/signup"
                            element={
                                <PublicRoute>
                                    <SignUp />
                                </PublicRoute>
                            }
                        />

                        {/* MAIN APP ROUTES */}
                        <Route path="/" element={<AppLayout />}>
                            {/* redirect / → /products */}
                            <Route index element={<Navigate to="/products" replace />} />

                            {/* PUBLIC ROUTES */}
                            <Route path="products" element={<Products />} />
                            <Route path="products/:id" element={<ProductDetail />} />

                            {/* PROTECTED ROUTES */}
                            <Route
                                path="cart"
                                element={
                                    <ProtectedRoute>
                                        <Cart />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="checkout"
                                element={
                                    <ProtectedRoute>
                                        <Checkout />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="orders"
                                element={
                                    <ProtectedRoute>
                                        <Orders />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="orders/:id"
                                element={
                                    <ProtectedRoute>
                                        <OrderDetail />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="profile"
                                element={
                                    <ProtectedRoute>
                                        <Profile />
                                    </ProtectedRoute>
                                }
                            />

                            {/* SELLER ROUTES */}
                            <Route
                                path="seller/products"
                                element={
                                    <ProtectedRoute>
                                        <ProductManagement />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="seller/products/new"
                                element={
                                    <ProtectedRoute>
                                        <ProductForm />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="seller/products/edit/:id"
                                element={
                                    <ProtectedRoute>
                                        <ProductForm />
                                    </ProtectedRoute>
                                }
                            />
                        </Route>

                        {/* CATCH ALL */}
                        <Route path="*" element={<Navigate to="/products" replace />} />
                    </Routes>
                </CartProvider>
            </BrowserRouter>
        </HelmetProvider>
    );
}

export default App;
