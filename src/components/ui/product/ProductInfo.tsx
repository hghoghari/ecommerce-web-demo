import { Star, Check, AlertTriangle, Tag, Package } from "lucide-react";

export default function ProductInfo({ product, addToCart }: any) {
    const isStockLow = product.stock > 0 && product.stock < 10;
    const isOutOfStock = product.stock === 0;

    return (
        <div className="space-y-6">

            {/* SKU */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                    <Package className="w-3 h-3" /> SKU: {product.sku}
                </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-semibold text-gray-900 leading-tight">
                {product.name}
            </h1>

            {/* Rating + Stock */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
                    <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                    <span className="font-semibold text-yellow-700">
                        {product.rating}
                    </span>
                    <span className="text-gray-600 text-sm">
                        ({product.reviewCount})
                    </span>
                </div>

                {/* Stock Status */}
                {isOutOfStock ? (
                    <span className="flex items-center gap-1.5 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                        <AlertTriangle className="w-4 h-4" /> Out of Stock
                    </span>
                ) : isStockLow ? (
                    <span className="flex items-center gap-1.5 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                        <AlertTriangle className="w-4 h-4" /> Only {product.stock} left
                    </span>
                ) : (
                    <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        <Check className="w-4 h-4" /> In Stock
                    </span>
                )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-brand-600">
                    ${product.price}
                </span>
                {product.compareAtPrice && (
                    <span className="text-lg text-gray-400 line-through">
                        ${product.compareAtPrice}
                    </span>
                )}
            </div>

            {/* Description */}
            <p className="text-base text-gray-600 leading-relaxed">
                {product.description}
            </p>

            {/* Tags */}
            {product.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag: string) => (
                        <span
                            key={tag}
                            className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                        >
                            <Tag className="w-3 h-3" /> {tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Add to Cart */}
            <button
                disabled={isOutOfStock}
                onClick={() => addToCart(product.id, 1)}
                className={`w-full py-3 rounded-lg text-lg font-semibold shadow transition ${isOutOfStock
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-brand-600 hover:bg-brand-700 text-white"
                    }`}
            >
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
        </div>
    );
}
