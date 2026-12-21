import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { dismiss } from "../../store/notesSlice";
import style from "./Toasts.module.css";

const Toast = ({ id, text, type }) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismiss(id)), 3500);
    return () => clearTimeout(timer);
  }, [id, dispatch]);

  return (
    <button
      type="button"
      className={`${style.toast} ${style[type]}`}
      onClick={() => dispatch(dismiss(id))}
    >
      {text}
    </button>
  );
};

export default function Toasts() {
  const notes = useSelector((s) => s.notes);
  return (
    <div className={style.stack} aria-live="polite">
      {notes.map((n) => (
        <Toast key={n.id} {...n} />
      ))}
    </div>
  );
}
