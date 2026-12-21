import { configureStore } from "@reduxjs/toolkit";
import auth from "./authSlice";
import cities from "./citiesSlice";
import notes from "./notesSlice";

export const store = configureStore({ reducer: { auth, cities, notes } });

store.subscribe(() => {
  const { auth, cities } = store.getState();
  localStorage.setItem("weather_cities", JSON.stringify(cities.items));
  localStorage.setItem("weather_favorites", JSON.stringify(cities.favorites));
  localStorage.setItem("weather_users", JSON.stringify(auth.users));
  localStorage.setItem("weather_user", JSON.stringify(auth.user));
});
