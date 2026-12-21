import { createSlice } from "@reduxjs/toolkit";
import { load } from "./load";
import { notify } from "./notesSlice";


const hash = async (text) => {
  const buffer = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(buffer), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
};

const auth = createSlice({
  name: "auth",
  initialState: {
    users: load("weather_users", []),
    user: load("weather_user", null),
  },
  reducers: {
    registered: (state, { payload }) => {
      state.users.push(payload);
      state.user = { username: payload.username, email: payload.email };
    },
    loggedIn: (state, { payload }) => {
      state.user = payload;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { logout } = auth.actions;
const { registered, loggedIn } = auth.actions;

export const signUp =
  ({ username, email, password }) =>
  async (dispatch, getState) => {
    const mail = email.trim().toLowerCase();
    const passwordHash = await hash(password);
    if (getState().auth.users.some((u) => u.email === mail)) {
      dispatch(notify("Такий email вже зареєстрований. Увійдіть.", "error"));
      return false;
    }
    dispatch(
      registered({ username: username.trim(), email: mail, passwordHash }),
    );
    dispatch(notify(`Вітаємо, ${username.trim()}!`));
    return true;
  };

export const logIn =
  ({ email, password }) =>
  async (dispatch, getState) => {
    const mail = email.trim().toLowerCase();
    const passwordHash = await hash(password);
    const found = getState().auth.users.find(
      (u) => u.email === mail && u.passwordHash === passwordHash,
    );
    if (!found) {
      dispatch(notify("Неправильний email або пароль.", "error"));
      return false;
    }
    dispatch(loggedIn({ username: found.username, email: found.email }));
    dispatch(notify(`З поверненням, ${found.username}!`));
    return true;
  };

export default auth.reducer;
