export default function LocationInput({
    radiusKm,
    setRadiusKm,
    onSearch,
    loading,
    latitude,
    longitude,
}) {
    return (
        <div className="mb-6">
            <div className="mb-3 text-gray-700">
                <span className="font-semibold">Your Location: </span>[
                {Number(latitude).toFixed(4)}, {Number(longitude).toFixed(4)}]
            </div>

            <div className="flex gap-2">
                <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={radiusKm}
                    onChange={(e) => setRadiusKm(e.target.value)}
                    className="w-full px-3 py-2 border rounded"
                    placeholder="Search radius in km"
                />
                <button
                    onClick={onSearch}
                    disabled={loading}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-70 transition duration-200"
                >
                    {loading ? "Searching..." : "Search"}
                </button>
            </div>
        </div>
    );
}
