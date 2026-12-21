import { createSlice } from "@reduxjs/toolkit";
import { fetchWeather } from "../services/weatherOpen";
import { load } from "./load";
import { notify } from "./notesSlice";

const cities = createSlice({
  name: "cities",
  initialState: {
    items: load("weather_cities", []),
    favorites: load("weather_favorites", []),
    selectedId: null,
  },
  reducers: {
    added: (state, { payload }) => {
      state.items.unshift(payload);
    },
    updated: (state, { payload }) => {
      state.items = state.items.map((c) => (c.id === payload.id ? payload : c));
    },
    removed: (state, { payload }) => {
      state.items = state.items.filter((c) => c.id !== payload);
      state.favorites = state.favorites.filter((id) => id !== payload);
      if (state.selectedId === payload) state.selectedId = null;
    },
    favoriteToggled: (state, { payload }) => {
      state.favorites = state.favorites.includes(payload)
        ? state.favorites.filter((id) => id !== payload)
        : [...state.favorites, payload];
    },
    selected: (state, { payload }) => {
      state.selectedId = payload;
    },
  },
});

const { added, updated, removed, favoriteToggled } = cities.actions;
export const { selected } = cities.actions;

export const addCity = (name) => async (dispatch, getState) => {
  if (!name.trim()) return;
  try {
    const city = await fetchWeather(name.trim());
    if (getState().cities.items.some((c) => c.id === city.id)) {
      dispatch(notify("Це місто вже є у вашому списку.", "error"));
      return;
    }
    dispatch(added(city));
    dispatch(notify(`Місто ${city.name} додано.`));
  } catch (error) {
    dispatch(notify(error.message, "error"));
  }
};

export const refreshCity = (name) => async (dispatch) => {
  try {
    const city = await fetchWeather(name);
    dispatch(updated(city));
    dispatch(notify(`Дані для міста ${city.name} оновлено.`));
  } catch {
    dispatch(notify("Не вдалося оновити дані.", "error"));
  }
};

export const deleteCity = (id) => (dispatch) => {
  dispatch(removed(id));
  dispatch(notify("Місто видалено."));
};

export const toggleFavorite = (id) => (dispatch, getState) => {
  dispatch(favoriteToggled(id));
  const isFav = getState().cities.favorites.includes(id);
  dispatch(notify(isFav ? "Додано до обраного." : "Прибрано з обраного."));
};

export default cities.reducer;
