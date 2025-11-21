import { useEffect, useState, useRef, useCallback } from "react";
import { getCategories } from "../service/apis/CategoryService";
import { getProducts } from "../service/apis/ProductService";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Star, Search, Package, Tag, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useLoading } from "../components/ui/loader/LoadingContext";
import { fixImageUrl } from "../utils/imageUtils";

export default function Products() {
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sort, setSort] = useState("newest");
    const [featured, setFeatured] = useState(false);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 12,
        total: 0,
        pages: 1,
    });
    const [hasMore, setHasMore] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const { addToCart } = useCart();
    const { setLoading } = useLoading();
    const observerTarget = useRef(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        // Reset products when filters change
        setProducts([]);
        setPagination({ page: 1, limit: 12, total: 0, pages: 1 });
        setHasMore(true);
        fetchProducts(1, true);
    }, [selectedCategory, searchQuery, minPrice, maxPrice, sort, featured]);

    // Infinite scroll observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
                    loadMore();
                }
            },
            { threshold: 0.1 }
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [hasMore, isLoadingMore, pagination.page]);

    const fetchCategories = async () => {
        try {
            const response: any = await getCategories();
            if (response.success) {
                setCategories(Array.isArray(response.data) ? response.data : response.data.categories || []);
            }
        } catch (error) {
            console.error("Failed to fetch categories", error);
        }
    };

    const fetchProducts = async (page: number, reset: boolean = false) => {
        if (page === 1) {
            setLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        try {
            const response: any = await getProducts(
                page,
                pagination.limit,
                selectedCategory,
                searchQuery,
                minPrice,
                maxPrice,
                sort,
                featured
            );

            if (response?.data?.success) {
                const newProducts = response.data.data.products || [];
                const paginationData = response.data.data.pagination;

                if (reset) {
                    console.log("RESET PRODUCTS:", newProducts);
                    setProducts(newProducts);
                } else {
                    setProducts((prev) => [...prev, ...newProducts]);
                }

                setPagination({
                    page: paginationData.page,
                    limit: paginationData.limit,
                    total: paginationData.total,
                    pages: paginationData.pages,
                });

                setHasMore(paginationData.page < paginationData.pages);
            }
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
            setIsLoadingMore(false);
        }
    };

    const loadMore = useCallback(() => {
        if (!isLoadingMore && hasMore) {
            const nextPage = pagination.page;
            fetchProducts(nextPage, false);
        }
    }, [pagination.page, isLoadingMore, hasMore]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
    };

    const handleCategoryChange = (categoryId: string) => {
        if (selectedCategory === categoryId) {
            setSelectedCategory("");
        } else {
            setSelectedCategory(categoryId);
        }
    };

    const clearFilters = () => {
        setSearchQuery("");
        setMinPrice("");
        setMaxPrice("");
        setSort("newest");
        setFeatured(false);
        setSelectedCategory("");
    };

    const hasActiveFilters = searchQuery || minPrice || maxPrice || featured || selectedCategory || sort !== "newest";

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header & Search */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>

                    <form onSubmit={handleSearch} className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        />
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    </form>
                </div>

                {/* Filters Bar */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                        <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
                            {/* Sort */}
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Sort By:</span>
                                <select
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    className="border-gray-300 rounded-lg text-sm focus:ring-brand-500 focus:border-brand-500 py-2 pl-3 pr-8"
                                >
                                    <option value="newest">Newest</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-700">Price:</span>
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={minPrice}
                                    onChange={(e) => setMinPrice(e.target.value)}
                                    className="w-20 border-gray-300 rounded-lg text-sm focus:ring-brand-500 focus:border-brand-500 py-2 px-3"
                                />
                                <span className="text-gray-400">-</span>
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(e.target.value)}
                                    className="w-20 border-gray-300 rounded-lg text-sm focus:ring-brand-500 focus:border-brand-500 py-2 px-3"
                                />
                            </div>

                            {/* Featured Toggle */}
                            <div className="flex items-center gap-2">
                                <label className="inline-flex items-center cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={featured}
                                        onChange={(e) => setFeatured(e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                                    <span className="ms-3 text-sm font-medium text-gray-700">Featured Only</span>
                                </label>
                            </div>
                        </div>

                        {/* Clear Filters */}
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium transition-colors whitespace-nowrap"
                            >
                                <X className="w-4 h-4" />
                                Clear Filters
                            </button>
                        )}
                    </div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-8">
                    <button
                        onClick={() => handleCategoryChange("")}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedCategory === ""
                            ? "bg-brand-600 text-white"
                            : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                            }`}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleCategoryChange(cat.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedCategory === cat.id
                                ? "bg-brand-600 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                <Link to={`/products/${product.id}`}>
                                    <img
                                        src={fixImageUrl(product.images?.[0] || "")}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                </Link>
                                {product.compareAtPrice && product.compareAtPrice > product.price && (
                                    <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                                        {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
                                    </div>
                                )}
                                {product.stock <= 10 && product.stock > 0 && (
                                    <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                                        Only {product.stock} left
                                    </div>
                                )}
                                {product.stock === 0 && (
                                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">Out of Stock</span>
                                    </div>
                                )}
                                <button
                                    onClick={() => addToCart(product.id, 1)}
                                    disabled={product.stock === 0}
                                    className="absolute bottom-3 right-3 bg-white text-brand-600 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-600 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-5 flex flex-col flex-grow">
                                <div className="mb-3">
                                    <div className="flex items-center gap-1 mb-1">
                                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                        <span className="text-xs font-medium text-gray-600">
                                            {product.rating} ({product.reviewCount} reviews)
                                        </span>
                                    </div>
                                    <Link to={`/products/${product.id}`}>
                                        <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2 mb-2">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    {/* Product Tags/Chips */}
                                    {product.tags && product.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mb-2">
                                            {product.tags.slice(0, 2).map((tag: string, index: number) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                                                >
                                                    <Tag className="w-3 h-3" />
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Stock Info */}
                                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                                        <Package className="w-3 h-3" />
                                        <span>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
                                    </div>
                                </div>

                                <div className="mt-auto flex items-center justify-between">
                                    <div className="flex flex-col">
                                        {product.compareAtPrice && product.compareAtPrice > product.price ? (
                                            <>
                                                <span className="text-xs text-gray-400 line-through">
                                                    ${product.compareAtPrice.toFixed(2)}
                                                </span>
                                                <span className="text-lg font-bold text-brand-600">
                                                    ${product.price.toFixed(2)}
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-lg font-bold text-gray-900">
                                                ${product.price.toFixed(2)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Loading More Indicator */}
                {isLoadingMore && (
                    <div className="flex justify-center items-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
                    </div>
                )}

                {/* Infinite Scroll Trigger */}
                <div ref={observerTarget} className="h-10" />

                {/* No More Products Message */}
                {!hasMore && products.length > 0 && (
                    <div className="text-center py-8 text-gray-500">
                        You've reached the end of the products list
                    </div>
                )}

                {/* No Products Found */}
                {products.length === 0 && !isLoadingMore && (
                    <div className="text-center py-16">
                        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                        <p className="text-gray-500">Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
}
