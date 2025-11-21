import { useEffect, useState } from "react";
import { getOrders } from "../service/apis/OrderService";
import { useLoading } from "../components/ui/loader/LoadingContext";
import { Package, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import OrderDetailDialog from "../components/ui/OrderDetailDialog";

export default function Orders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [showDetailDialog, setShowDetailDialog] = useState(false);
    const { setLoading } = useLoading();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response: any = await getOrders();
            if (response?.success && response?.data) {
                if (Array.isArray(response.data)) {
                    setOrders(response.data);
                } else if (response.data.orders && Array.isArray(response.data.orders)) {
                    setOrders(response.data.orders);
                } else {
                    setOrders([]);
                }
            } else {
                setOrders([]);
            }
        } catch (error) {
            console.error("Failed to fetch orders", error);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const handleOrderClick = (order: any) => {
        setSelectedOrder(order);
        setShowDetailDialog(true);
    };

    const handleCloseDialog = () => {
        setShowDetailDialog(false);
        setSelectedOrder(null);
    };

    return (
        <>
            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-6">My Orders</h1>

                {!orders || orders.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                        <Package className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No orders yet</h3>
                        <p className="text-gray-500 mb-6">Start shopping to see your orders here.</p>
                        <Link
                            to="/products"
                            className="inline-block bg-brand-600 text-white px-6 py-2 rounded-lg hover:bg-brand-700 transition"
                        >
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <button
                                key={order.id}
                                onClick={() => handleOrderClick(order)}
                                className="w-full block bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden text-left"
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono text-sm text-gray-500">
                                                #{order.id?.slice(-8)}
                                            </span>
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                    order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-400" />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Order Date</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Items</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                                            <p className="text-lg font-bold text-brand-600">
                                                ${order.total?.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Order Items Preview */}
                                    <div className="border-t border-gray-100 pt-4">
                                        <p className="text-xs text-gray-500 mb-2">Items in this order:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {order.items?.slice(0, 3).map((item: any, index: number) => (
                                                <span
                                                    key={index}
                                                    className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                                                >
                                                    {item.name} ({item.quantity})
                                                </span>
                                            ))}
                                            {order.items?.length > 3 && (
                                                <span className="text-xs bg-brand-100 text-brand-700 px-2 py-1 rounded font-medium">
                                                    +{order.items.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Order Detail Dialog */}
            <OrderDetailDialog
                isOpen={showDetailDialog}
                onClose={handleCloseDialog}
                order={selectedOrder}
            />
        </>
    );
}
