import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../service/apis/OrderService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useLoading } from "../components/ui/loader/LoadingContext";
import ConfirmDialog from "../components/ui/ConfirmDialog";

export default function Checkout() {
    const { cartItems, cartCount, clearCart } = useCart();
    const navigate = useNavigate();
    const { setLoading } = useLoading();

    const [formData, setFormData] = useState({
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        paymentMethod: "credit_card"
    });

    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [placedOrder, setPlacedOrder] = useState<any>(null);

    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const tax = subtotal * 0.08; // 8% tax
    const shipping = 15.99; // Fixed shipping
    const total = subtotal + tax + shipping;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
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
                shippingAddress: `${formData.street}, ${formData.city}, ${formData.state} ${formData.zipCode}, ${formData.country}`,
                paymentMethod: formData.paymentMethod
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
        navigate("/cart");
        return null;
    }

    return (
        <>
            <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h1 className="text-2xl font-bold mb-6">Checkout</h1>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="font-semibold mb-4">Shipping Address</h2>
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Street Address"
                                    required
                                    value={formData.street}
                                    onChange={e => setFormData({ ...formData, street: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="City"
                                        required
                                        value={formData.city}
                                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    />
                                    <input
                                        type="text"
                                        placeholder="State"
                                        required
                                        value={formData.state}
                                        onChange={e => setFormData({ ...formData, state: e.target.value })}
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="ZIP Code"
                                        required
                                        value={formData.zipCode}
                                        onChange={e => setFormData({ ...formData, zipCode: e.target.value })}
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Country"
                                        required
                                        value={formData.country}
                                        onChange={e => setFormData({ ...formData, country: e.target.value })}
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="font-semibold mb-4">Payment Method</h2>
                            <select
                                value={formData.paymentMethod}
                                onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                            >
                                <option value="credit_card">Credit Card</option>
                                <option value="paypal">PayPal</option>
                                <option value="cod">Cash on Delivery</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700 transition"
                        >
                            Proceed to Checkout (${total.toFixed(2)})
                        </button>
                    </form>
                </div>

                <div>
                    <div className="bg-gray-50 p-6 rounded-xl sticky top-24">
                        <h2 className="font-semibold mb-4">Order Summary</h2>
                        <div className="space-y-3 mb-4">
                            {cartItems.map(item => (
                                <div key={item.productId} className="flex justify-between text-sm">
                                    <span>{item.product.name} x {item.quantity}</span>
                                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-200 pt-4 space-y-2">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (8%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>${shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-200">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showConfirmDialog}
                onClose={() => setShowConfirmDialog(false)}
                onConfirm={handleConfirmOrder}
                title="Confirm Your Order"
                message={`Are you sure you want to place this order for $${total.toFixed(2)}? Your order will be processed and you will receive a confirmation email.`}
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
                message={`Your order has been placed successfully! Order ID: ${placedOrder?.id?.slice(-8) || 'N/A'}. You can track your order in the Orders section.`}
                confirmText="View Orders"
                type="success"
            />
        </>
    );
}
