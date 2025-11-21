import { useState } from "react";

export default function ProductImages({ images, featured }: any) {
    const [activeImg, setActiveImg] = useState(0);

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-gray-100 rounded-xl shadow-sm p-4 flex items-center justify-center aspect-square">
                <img
                    src={images[activeImg]}
                    alt="Product"
                    className="w-full h-full object-contain"
                />

                {featured && (
                    <span className="absolute top-4 left-4 bg-brand-600 text-white px-3 py-1 text-xs rounded-full shadow">
                        Featured
                    </span>
                )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {images.map((img: string, idx: number) => (
                    <button
                        key={idx}
                        onClick={() => setActiveImg(idx)}
                        className={`w-20 h-20 rounded-lg overflow-hidden border transition ${activeImg === idx
                                ? "border-brand-500 ring-2 ring-brand-300"
                                : "border-gray-300 hover:border-brand-400"
                            }`}
                    >
                        <img src={img} className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>
        </div>
    );
}
