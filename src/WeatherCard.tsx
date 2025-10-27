import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

type WeatherData = {
  name: string;
  main: { temp: number; humidity: number };
  weather: { description: string; icon: string }[];
};

const API_KEY = "25ec2917e702cc8b68b3407bd749f60";

const fetchWeatherByCity = async (city: string): Promise<WeatherData> => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) throw new Error("City not found. Please check the spelling.");
  return res.json();
};

const fetchWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData> => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) throw new Error("Unable to fetch weather for your location");
  return res.json();
};

const WeatherCard = () => {
  const [city, setCity] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        () => {}
      );
    }
  }, []);

  const { data: weather, refetch, status, error } = useQuery({
    queryKey: ["weather", city, coords],
    queryFn: () => (coords ? fetchWeatherByCoords(coords.lat, coords.lon) : fetchWeatherByCity(city)),
    enabled: !!coords,
    staleTime: Infinity,
  });

  const handleSearch = () => {
    if (city.trim() === "") return;
    setCoords(null);
    refetch();
  };

  return (
    <div className="userCard flex flex-col gap-3 w-2/4 mx-auto bg-white rounded-lg my-[10px] p-8 text-slate-700 font-sans">
      <h1 className="text-pink-500 text-center font-bold text-lg">Weather Search</h1>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter city name..."
          className="border px-4 py-2 rounded-lg flex-1 outline-none"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          onClick={handleSearch}
          className="bg-pink-500 hover:bg-pink-600 transition text-white px-4 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {status === "pending" && (
        <p className="text-center mt-4 text-gray-500">Fetching weather...</p>
      )}

      {status === "error" && (
        <p className="text-center mt-4 text-red-600">
          {error instanceof Error ? error.message : "Error fetching data"}
        </p>
      )}

      {status === "success" && weather && (
        <div className="text-center mt-4">
          <h2 className="text-xl font-semibold">{weather.name}</h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
            className="mx-auto"
          />
          <p className="text-lg mt-2">{weather.main.temp}°C</p>
          <p className="capitalize text-gray-600">{weather.weather[0].description}</p>
          <p className="text-gray-600 mt-1">Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;
