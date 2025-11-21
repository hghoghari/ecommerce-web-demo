import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../service/apis/ProductService";
import { useLoading } from "../components/ui/loader/LoadingContext";
import { useCart } from "../context/CartContext";
import ProductImages from "../components/ui/product/ProductImages";
import ProductSpecs from "../components/ui/product/ProductSpecs";
import ProductReviews from "../components/ui/product/ProductReviews";
import ProductInfo from "../components/ui/product/ProductInfo";

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const { setLoading } = useLoading();
    const { addToCart } = useCart();

    const [product, setProduct] = useState<any>(null);

    const fetchProduct = async () => {
        if (!id) return;
        setLoading(true);
        try {
            const response: any = await getProductById(id);
            if (response.success) setProduct(response.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    if (!product) return null;

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-16">

            {/* TOP GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <ProductImages
                    images={product.images}
                    featured={product.featured}
                />
                <ProductInfo product={product} addToCart={addToCart} />
            </div>

            {/* SPECS */}
            <ProductSpecs specs={product.specifications} />

            {/* REVIEWS */}
            <ProductReviews
                reviews={product.reviews}
                productId={product.id}
                onReviewAdded={fetchProduct}
            />
        </div>
    );
}
