import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { createOrder } from "../service/apis/OrderService";
import { useLoading } from "../components/ui/loader/LoadingContext";
import { toast } from "react-toastify";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import { fixImageUrl } from "../utils/imageUtils";

export default function Cart() {
    const { cartItems, removeFromCart, cartCount, addToCart, clearCart } = useCart();
    const navigate = useNavigate();
    const { setLoading } = useLoading();

    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [placedOrder, setPlacedOrder] = useState<any>(null);

    const subtotal = cartItems.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0
    );
    const tax = subtotal * 0.08;
    const shipping = 15.99;
    const total = subtotal + tax + shipping;

    const handleProceedToCheckout = () => {
        const outOfStockItems = cartItems.filter(item => item.product.stock === 0);
        if (outOfStockItems.length > 0) {
            toast.error("Please remove out of stock items before checkout");
            return;
        }

        setShowConfirmDialog(true);
    };

    const handleConfirmOrder = async () => {
        setShowConfirmDialog(false);
        setLoading(true);
        try {
            const orderData = {
                items: cartItems.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity
                })),
                shippingAddress: "Default Address",
                paymentMethod: "credit_card"
            };

            const response: any = await createOrder(orderData);
            if (response?.success) {
                setPlacedOrder(response.data);
                await clearCart();
                setShowSuccessDialog(true);
            } else {
                toast.error("Failed to place order");
            }
        } catch (error) {
            console.error("Failed to place order", error);
            toast.error("Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSuccessConfirm = () => {
        setShowSuccessDialog(false);
        navigate("/orders");
    };

    if (cartCount === 0) {
        return (
            <div className="p-10 text-center">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <Link to="/products" className="text-brand-500 hover:underline text-lg">
                    Continue Shopping →
                </Link>
            </div>
        );
    }

    return (
        <>
            <div className="p-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* LEFT: CART ITEMS */}
                <div className="lg:col-span-2 space-y-4">
                    <h1 className="text-3xl font-semibold mb-4">Shopping Cart</h1>

                    <div className="bg-white rounded-xl shadow-md overflow-hidden divide-y">
                        {cartItems.map((item) => (
                            <div key={item.productId} className="flex gap-6 p-5">

                                {/* Image */}
                                <Link to={`/products/${item.productId}`} className="shrink-0">
                                    <img
                                        src={fixImageUrl(item.product.images?.[0] || "")}
                                        alt={item.product.name}
                                        className="w-28 h-28 rounded-lg object-cover border"
                                    />
                                </Link>

                                {/* Product Info */}
                                <div className="flex-1">
                                    <Link
                                        to={`/products/${item.productId}`}
                                        className="font-semibold text-lg text-gray-900 hover:text-brand-600 transition"
                                    >
                                        {item.product.name}
                                    </Link>

                                    <p className="text-gray-500 text-sm mt-1">
                                        Added on: {new Date(item.addedAt).toLocaleDateString()}
                                    </p>

                                    {/* Stock Badge */}
                                    <div className="mt-2">
                                        <span
                                            className={`text-xs px-2 py-1 rounded-full font-medium ${item.product.stock === 0
                                                ? "bg-red-100 text-red-700"
                                                : item.product.stock < 10
                                                    ? "bg-orange-100 text-orange-700"
                                                    : "bg-green-100 text-green-700"
                                                }`}
                                        >
                                            {item.product.stock === 0
                                                ? "Out of Stock"
                                                : item.product.stock < 10
                                                    ? `Only ${item.product.stock} left`
                                                    : "In Stock"}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 mt-3">
                                        <span className="text-xl font-bold text-gray-900">
                                            ${item.product.price}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col items-end gap-4">

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-2">

                                        {/* Decrease */}
                                        <button
                                            disabled={item.quantity <= 1}
                                            onClick={() => addToCart(item.productId, -1)}
                                            className={`w-8 h-8 flex items-center justify-center rounded-lg border 
                                                ${item.quantity <= 1
                                                    ? "opacity-40 cursor-not-allowed"
                                                    : "hover:bg-gray-100"}
                                            `}
                                        >
                                            -
                                        </button>

                                        <span className="px-3 py-1.5 text-sm font-semibold bg-gray-100 rounded-lg border">
                                            {item.quantity}
                                        </span>

                                        {/* Increase */}
                                        <button
                                            onClick={() => addToCart(item.productId, +1)}
                                            disabled={item.quantity >= item.product.stock}
                                            className={`w-8 h-8 flex items-center justify-center rounded-lg border 
                                                ${item.quantity >= item.product.stock
                                                    ? "opacity-40 cursor-not-allowed"
                                                    : "hover:bg-gray-100"}
                                            `}
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Remove */}
                                    <button
                                        onClick={() => removeFromCart(item.productId)}
                                        className="flex items-center gap-1 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
                                    >
                                        <Trash2 className="w-4 h-4" /> Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT: SUMMARY */}
                <div>
                    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24 space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>

                        <div className="space-y-2">
                            <div className="flex justify-between text-gray-700">
                                <span>Items ({cartCount})</span>
                                <span className="font-semibold">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                                <span>Tax (8%)</span>
                                <span className="font-semibold">${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                                <span>Shipping</span>
                                <span className="font-semibold">${shipping.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="border-t pt-4">
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleProceedToCheckout}
                            className="w-full bg-brand-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-brand-700 transition shadow"
                        >
                            Proceed to Checkout →
                        </button>

                        <Link
                            to="/products"
                            className="block text-center text-brand-500 hover:underline mt-2"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>

            {/* Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showConfirmDialog}
                onClose={() => setShowConfirmDialog(false)}
                onConfirm={handleConfirmOrder}
                title="Confirm Your Order"
                message={`Are you sure you want to place this order for $${total.toFixed(2)}? Your order includes ${cartCount} item${cartCount > 1 ? 's' : ''} and will be processed immediately.`}
                confirmText="Place Order"
                cancelText="Cancel"
                type="confirm"
            />

            {/* Success Dialog */}
            <ConfirmDialog
                isOpen={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                onConfirm={handleSuccessConfirm}
                title="Order Placed Successfully!"
                message={`Your order has been placed successfully! Order ID: ${placedOrder?.id?.slice(-8) || 'N/A'}. Total amount: $${placedOrder?.total?.toFixed(2) || total.toFixed(2)}. You can track your order in the Orders section.`}
                confirmText="View Orders"
                type="success"
            />
        </>
    );
}
