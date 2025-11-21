import { Star } from "lucide-react";

export default function ProductCard({ product, onAddToCart, onView }: any) {
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition border overflow-hidden flex flex-col">

            {/* Image */}
            <div className="relative cursor-pointer" onClick={onView}>
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                />
                {product.featured && (
                    <span className="absolute top-3 left-3 bg-brand-500 text-white px-2 py-1 text-xs rounded">
                        Featured
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col">

                {/* Name */}
                <h2
                    onClick={onView}
                    className="text-lg font-semibold cursor-pointer hover:text-brand-500 transition"
                >
                    {product.name}
                </h2>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1">
                    <Star className="size-4 fill-yellow-500 stroke-yellow-500" />
                    <span>{product.rating}</span>
                    <span className="text-gray-400">({product.reviewCount})</span>
                </div>

                {/* Price */}
                <div className="mt-2">
                    <p className="text-xl font-bold">${product.price}</p>
                    {product.compareAtPrice && (
                        <p className="line-through text-gray-400 text-sm">
                            ${product.compareAtPrice}
                        </p>
                    )}
                </div>

                {/* Buttons */}
                <div className="mt-4 flex gap-2">
                    <button
                        onClick={onView}
                        className="flex-1 border border-brand-500 text-brand-500 rounded py-2 hover:bg-brand-50 transition"
                    >
                        View
                    </button>

                    <button
                        onClick={() => onAddToCart(product.id)}
                        className="flex-1 bg-brand-500 text-white rounded py-2 hover:bg-brand-600 transition"
                    >
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}
