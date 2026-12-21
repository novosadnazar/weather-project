import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import "./index.css";
import Header from "./components/Header/Header";
import Modal from "./components/Modal/Modal";
import Hero from "./components/Hero/Hero";
import CardList from "./components/CardList/CardList";
import Slider from "./components/Slider/Slider";
import Footer from "./components/Footer/Footer";
import NewsPart from "./components/NewsPart/NewsPart";
import Gallery from "./components/Gallery/Gallery";
import Contacts from "./components/Contacts/Contacts";
import Toasts from "./components/Toasts/Toasts";
import {
  addCity,
  deleteCity,
  refreshCity,
  selected,
  toggleFavorite,
} from "./store/citiesSlice";

function Cities({ onlyFavorites }) {
  const dispatch = useDispatch();
  const { items, favorites, selectedId } = useSelector((s) => s.cities);
  const list = onlyFavorites
    ? items.filter((c) => favorites.includes(c.id))
    : items;
  const current = list.find((c) => c.id === selectedId) ?? null;

  return (
    <>
      <main style={{ padding: "0 20px", maxWidth: "1200px", margin: "0 auto" }}>
        {onlyFavorites && (
          <h1 style={{ textAlign: "center", marginTop: 40 }}>Обрані міста</h1>
        )}
        {list.length === 0 ? (
          <p style={{ textAlign: "center", margin: "40px 0", color: "#666" }}>
            {onlyFavorites
              ? "Ще немає обраних міст. Натисніть на сердечко на картці."
              : "Список порожній. Додайте місто через пошук вище ☝️"}
          </p>
        ) : (
          <CardList
            cities={list}
            favorites={favorites}
            onFavorite={(id) => dispatch(toggleFavorite(id))}
            onRefresh={(name) => dispatch(refreshCity(name))}
            onDelete={(id) => dispatch(deleteCity(id))}
            onSelect={(city) => dispatch(selected(city.id))}
          />
        )}
      </main>
      <NewsPart selectedCity={current} weatherDetails={current} />
    </>
  );
}

function App() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const toggle = () => setOpen((prev) => !prev);

  return (
    <>
      <Header onToggle={toggle} />
      {open && <Modal onToggle={toggle} />}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero city={(name) => dispatch(addCity(name))} />
              <Cities />
              <Gallery />
              <Slider />
            </>
          }
        />
        <Route path="/favorites" element={<Cities onlyFavorites />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <Toasts />
    </>
  );
}

export default App;
