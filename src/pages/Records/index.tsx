import { useEffect, useState } from "react";

function Records() {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          };
          setLocation(coords);

          // Cache in localStorage for offline use
          localStorage.setItem("lastLocation", JSON.stringify(coords));
        },
        (err) => {
          console.error("Geolocation error:", err);

          // Fallback to cached location if available
          const cached = localStorage.getItem("lastLocation");
          if (cached) {
            setLocation(JSON.parse(cached));
            setError("Offline mode: showing last known location");
          } else {
            setError("Unable to fetch location (offline & no cache)");
          }
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      setError("Geolocation not supported");
    }
  }, []);

  return (
    <div>
      {location ? (
        <p>
          Lat: {location.lat}, Lon: {location.lon}
        </p>
      ) : (
        <p>{error || "Fetching location..."}</p>
      )}
    </div>
  );
}

export default Records;
