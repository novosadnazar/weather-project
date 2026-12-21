// https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${appid}&units=metric

const API_KEY = "da90f2e46287491baefdd051c0002a45";

const parseWeatherData = (data) => {
  const utcDate = new Date();
  const localTimeMillis =
    utcDate.getTime() +
    utcDate.getTimezoneOffset() * 60000 +
    data.timezone * 1000;
  const cityDateObject = new Date(localTimeMillis);

  const formattedTime = cityDateObject.toLocaleTimeString("uk-UA", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedDate = cityDateObject.toLocaleDateString("uk-UA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const rawDay = cityDateObject.toLocaleDateString("en-US", {
    weekday: "long",
  });
  const formattedDay = rawDay.charAt(0).toUpperCase() + rawDay.slice(1);

  return {
    id: data.id,
    name: data.name,
    country: data.sys.country,
    time: formattedTime,
    date: formattedDate,
    day: formattedDay,
    temp: Math.round(data.main.temp),
    condition: data.weather[0].main,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    wind: data.wind.speed,
  };
};

export const fetchWeather = async (name) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(name)}&units=metric&appid=${API_KEY}`,
  );
  if (!res.ok) throw new Error("Місто не знайдено.");
  return parseWeatherData(await res.json());
};