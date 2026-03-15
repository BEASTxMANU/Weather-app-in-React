const weatherIcons = {
  clear: "☀️",
  clouds: "☁️",
  rain: "🌧️",
  drizzle: "🌦️",
  thunderstorm: "⛈️",
  snow: "❄️",
  mist: "🌫️",
  smoke: "🌫️",
  haze: "🌫️",
  fog: "🌫️",
  default: "🌡️",
};

export function getWeatherIcon(main) {
  if (!main) return weatherIcons.default;
  const key = main.toLowerCase();
  return weatherIcons[key] || weatherIcons.default;
}

export function getGradient(main) {
  if (!main) return "gradient-default";
  const key = main.toLowerCase();
  const map = {
    clear: "gradient-clear",
    clouds: "gradient-clouds",
    rain: "gradient-rain",
    drizzle: "gradient-rain",
    thunderstorm: "gradient-storm",
    snow: "gradient-snow",
    mist: "gradient-mist",
    haze: "gradient-mist",
    fog: "gradient-mist",
    smoke: "gradient-mist",
  };
  return map[key] || "gradient-default";
}
