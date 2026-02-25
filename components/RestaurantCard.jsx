export default function RestaurantCard({ restaurant }) {
    const distance =
        restaurant.distance_km ??
        restaurant.distance ??
        restaurant.distanceInKm ??
        null;

    return (
        <div className="bg-gray-50 p-4 rounded border">
            <h2 className="text-lg font-semibold">{restaurant.name || "Unnamed Restaurant"}</h2>
            {distance !== null && (
                <p className="text-gray-700">Distance: {Number(distance).toFixed(2)} km away</p>
            )}
            {restaurant.address && <p className="text-gray-600">Address: {restaurant.address}</p>}
        </div>
    );
}
