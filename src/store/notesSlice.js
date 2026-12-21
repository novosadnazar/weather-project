import { createSlice, nanoid } from "@reduxjs/toolkit";

const notes = createSlice({
  name: "notes",
  initialState: [],
  reducers: {
    notify: {
      reducer: (state, { payload }) => {
        state.push(payload);
      },
      prepare: (text, type = "success") => ({
        payload: { id: nanoid(), text, type },
      }),
    },
    dismiss: (state, { payload }) => state.filter((n) => n.id !== payload),
  },
});

export const { notify, dismiss } = notes.actions;
export default notes.reducer;
