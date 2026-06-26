import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "favorites",

  initialState:
    JSON.parse(
      localStorage.getItem("favorites")
    ) || [],

  reducers: {

    addFavorite: (state, action) => {

      const exists = state.find(
        college =>
          college.id === action.payload.id
      );

      if (!exists) {

        state.push(action.payload);

        localStorage.setItem(
          "favorites",
          JSON.stringify(state)
        );

        alert("College added to favorites!");
      } else {

        alert("College is already in favorites!");

      }

    },

    removeFavorite: (state, action) => {

      const updatedFavorites =
        state.filter(
          college =>
            college.id !== action.payload
        );

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );

      return updatedFavorites;

    }

  }

});

export const {
  addFavorite,
  removeFavorite
} = favoriteSlice.actions;

export default favoriteSlice.reducer;