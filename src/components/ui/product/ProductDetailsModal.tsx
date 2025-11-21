import { X } from "lucide-react";

export default function ProductDetailsModal({ product, onClose }: any) {
    if (!product) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-3xl relative">

                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 bg-gray-100 rounded-full p-2"
                >
                    <X className="size-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <img src={product.images[0]} className="w-full h-72 object-cover rounded-xl" />

                    <div>
                        <h2 className="text-2xl font-bold">{product.name}</h2>
                        <p className="text-gray-600 mt-2">{product.description}</p>

                        <p className="text-2xl font-semibold mt-4">${product.price}</p>

                        <button className="mt-6 bg-brand-500 text-white py-2 rounded w-full">
                            Add to Cart
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
