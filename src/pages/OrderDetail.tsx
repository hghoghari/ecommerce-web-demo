import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrderById } from "../service/apis/OrderService";
import { useLoading } from "../components/ui/loader/LoadingContext";
import { Package, MapPin, CreditCard, ChevronLeft } from "lucide-react";

export default function OrderDetail() {
    const { id } = useParams<{ id: string }>();
    const [order, setOrder] = useState<any>(null);
    const { setLoading } = useLoading();

    useEffect(() => {
        if (id) fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        setLoading(true);
        try {
            const response: any = await getOrderById(id!);
            if (response.success) {
                setOrder(response.data.order);
            }
        } catch (error) {
            console.error("Failed to fetch order", error);
        } finally {
            setLoading(false);
        }
    };

    if (!order) return null;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <Link to="/orders" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-6">
                <ChevronLeft className="w-4 h-4 mr-1" /> Back to Orders
            </Link>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-start">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900 mb-1">Order #{order.id.slice(-8)}</h1>
                        <p className="text-sm text-gray-500">
                            Placed on {new Date(order.createdAt).toLocaleString()}
                        </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                'bg-blue-100 text-blue-700'
                        }`}>
                        {order.status}
                    </span>
                </div>

                {/* Items */}
                <div className="p-6 border-b border-gray-100">
                    <h2 className="font-semibold mb-4 flex items-center gap-2">
                        <Package className="w-4 h-4" /> Items
                    </h2>
                    <div className="space-y-4">
                        {order.items.map((item: any) => (
                            <div key={item.id} className="flex gap-4">
                                <img
                                    src={item.product.images[0]}
                                    alt={item.product.name}
                                    className="w-16 h-16 rounded-lg object-cover border"
                                />
                                <div className="flex-1">
                                    <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-medium">${item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                    <div>
                        <h2 className="font-semibold mb-3 flex items-center gap-2">
                            <MapPin className="w-4 h-4" /> Shipping Address
                        </h2>
                        <div className="text-sm text-gray-600">
                            <p>{order.shippingAddress.street}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                            <p>{order.shippingAddress.country}</p>
                        </div>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-3 flex items-center gap-2">
                            <CreditCard className="w-4 h-4" /> Payment Info
                        </h2>
                        <div className="text-sm text-gray-600">
                            <p>Method: {order.paymentMethod}</p>
                            <p>Status: {order.paymentStatus}</p>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${order.subtotal}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Shipping</span>
                            <span>${order.shippingCost}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Tax</span>
                            <span>${order.tax}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-200">
                            <span>Total</span>
                            <span>${order.totalAmount}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
