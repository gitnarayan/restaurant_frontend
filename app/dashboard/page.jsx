"use client";

import { useState } from "react";
import API from "../../services/api";
import RestaurantCard from "../../components/RestaurantCard";
import LocationInput from "../../components/LocationInput";

const DEFAULT_LOCATION = {
    latitude: 22.3039,
    longitude: 70.8022,
};

export default function Dashboard() {
    const [restaurants, setRestaurants] = useState([]);
    const [radiusKm, setRadiusKm] = useState(2);
    const [loading, setLoading] = useState(false);

    const searchResults = async () => {
        setLoading(true);

        try {
            const radiusMeters = Number(radiusKm) * 1000;
            const res = await API.post("/restaurants/nearby", {
                latitude: DEFAULT_LOCATION.latitude,
                longitude: DEFAULT_LOCATION.longitude,
                radius: radiusMeters,
            });

            const data = Array.isArray(res?.data?.data)
                ? res.data.data
                : Array.isArray(res?.data)
                  ? res.data
                  : [];
            setRestaurants(data);
        } catch (error) {
            console.error(error);
            alert("Failed to fetch nearby restaurants");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <div className="max-w-3xl mx-auto bg-white rounded shadow p-5">
                <h1 className="text-3xl font-bold mb-4">Nearby Restaurants</h1>

                <LocationInput
                    radiusKm={radiusKm}
                    setRadiusKm={setRadiusKm}
                    onSearch={searchResults}
                    loading={loading}
                    latitude={DEFAULT_LOCATION.latitude}
                    longitude={DEFAULT_LOCATION.longitude}
                />

                <div className="space-y-3">
                    {restaurants.length === 0 && !loading && (
                        <p className="text-gray-500">
                            No restaurants loaded yet. Click Search.
                        </p>
                    )}
                    {restaurants.map((restaurant, index) => (
                        <RestaurantCard
                            key={restaurant.id || restaurant._id || index}
                            restaurant={restaurant}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
