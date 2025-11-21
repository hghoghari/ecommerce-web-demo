export default function ProductSpecs({ specs }: any) {
    return (
        <div className="pt-6 border-t border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Technical Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(specs).map(([key, value]: any) => (
                    <div
                        key={key}
                        className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm"
                    >
                        <div className="text-gray-500 capitalize">{key}</div>
                        <div className="font-semibold text-gray-900">{value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
