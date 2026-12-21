import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { logIn, signUp } from "../../store/authSlice";
import style from "./Modal.module.css";
import { createPortal } from "react-dom";

const rootModal = document.querySelector("#root-modal");

const Modal = ({ onToggle }) => {
  const dispatch = useDispatch();
  const [isLogin, setIsLogin] = useState(true);
  const title = isLogin ? "Log In" : "Sign up";
  const [userNameInput, setUserNameInput] = useState("");

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        onToggle();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onToggle]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onToggle();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!isLogin && !userNameInput.trim()) return;
    const action = isLogin
      ? logIn(data)
      : signUp({ ...data, username: userNameInput });
    if (await dispatch(action)) onToggle();
  };

  return createPortal(
    <div className={style.backdrop} onClick={handleBackdropClick}>
      <div className={style.modal}>
        <h2 className={style.modalTitle}>{title}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label className={style.modalLabel}>
              Username
              <input
                type="text"
                placeholder="Username"
                className={style.modalInput}
                value={userNameInput}
                onChange={(e) => setUserNameInput(e.target.value)}
                required
              />
            </label>
          )}
          <label className={style.modalLabel}>
            E-Mail
            <input
              type="email"
              name="email"
              placeholder="E-Mail"
              className={style.modalInput}
              required
            />
          </label>
          <label className={style.modalLabel}>
            Password
            <input
              type="password"
              name="password"
              minLength={6}
              placeholder="Password"
              className={style.modalInput}
              required
            />
          </label>

          <button type="submit" className={style.modalBtn}>
            {title}
          </button>
        </form>

        <p className={style.modalText}>
          {isLogin ? "No account yet?" : "Already have an account?"}
          <button
            type="button"
            className={style.switchBtn}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign up" : "Log In"}
          </button>
        </p>
      </div>
    </div>,
    rootModal,
  );
};

export default Modal;
