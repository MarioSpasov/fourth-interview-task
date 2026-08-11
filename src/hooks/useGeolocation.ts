import { useState, useEffect } from "react";

export interface GeolocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface UseGeolocationReturn {
  location: GeolocationCoordinates | null;
  error: string | null;
  loading: boolean;
}

export const useGeolocation = (): UseGeolocationReturn => {
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    const successHandler = (position: GeolocationPosition): void => {
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setError(null);
      setLoading(false);
    };

    const errorHandler = (error: GeolocationPositionError): void => {
      setError(`Geolocation error: ${error.message}`);
      setLoading(false);
    };

    navigator.geolocation.getCurrentPosition(successHandler, errorHandler);
  }, []);

  return { location, error, loading };
};
