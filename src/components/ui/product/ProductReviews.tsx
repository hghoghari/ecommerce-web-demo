import { useState } from "react";
import { Star, CheckCircle, Send } from "lucide-react";
import { createReview } from "../../../service/apis/ReviewService";
import { toast } from "react-toastify";

export default function ProductReviews({ reviews, productId, onReviewAdded }: any) {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response: any = await createReview({ productId, rating, comment });
            if (response.success) {
                toast.success("Review submitted successfully");
                setComment("");
                setRating(5);
                if (onReviewAdded) onReviewAdded();
            }
        } catch (error) {
            console.error("Failed to submit review", error);
            toast.error("Failed to submit review");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-10 border-t border-gray-200">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Customer Reviews</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <h3 className="font-semibold mb-4">Write a Review</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className={`p-1 rounded-full transition ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                                        >
                                            <Star className="w-6 h-6 fill-current" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    className="w-full p-2 border rounded-lg h-24 resize-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    placeholder="Share your thoughts..."
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-brand-600 text-white py-2 rounded-lg hover:bg-brand-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Send className="w-4 h-4" />
                                {isSubmitting ? "Submitting..." : "Submit Review"}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                    {reviews.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
                    ) : (
                        reviews.map((review: any) => (
                            <div
                                key={review.id}
                                className="p-5 bg-white border rounded-lg shadow-sm hover:shadow transition"
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <span className="font-semibold ml-1">{review.rating}.0</span>

                                    {review.verifiedPurchase && (
                                        <span className="flex items-center gap-1 text-green-600 text-xs ml-auto bg-green-50 px-2 py-1 rounded-full">
                                            <CheckCircle className="w-3 h-3" /> Verified Purchase
                                        </span>
                                    )}
                                </div>

                                <h3 className="font-semibold text-gray-900 mt-2">{review.title || "Review"}</h3>
                                <p className="text-gray-600 text-sm mt-1">{review.comment}</p>

                                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                                    <span className="text-xs text-gray-500">
                                        {review.user?.name || "Anonymous"}
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
