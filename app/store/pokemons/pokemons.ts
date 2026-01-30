import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { SimplePokemon } from '@/app/pokemons';
import type { RootState } from '..';

interface PokemonsState {
  favorites: { [key: string]: SimplePokemon };
}

const initialState: PokemonsState = {
  favorites: {}
};

const pokemonsSlice = createSlice({
  name: 'pokemons',
  initialState,
  reducers: {
    setFavorites(state, action: PayloadAction<{ [key: string]: SimplePokemon }>) {
      state.favorites = action.payload;
    },
    toggleFavorite(state, action: PayloadAction<SimplePokemon>) {
      const pokemon = action.payload;
      const { id } = pokemon;

      if (!!state.favorites[id]) {
        delete state.favorites[id];
      } else {
        state.favorites[id] = pokemon;
      }

      localStorage.setItem('favorite-pokemons', JSON.stringify(state.favorites));
    }
  }
});

export const { toggleFavorite, setFavorites } = pokemonsSlice.actions;

export default pokemonsSlice.reducer;

// Selector memoizado para obtener los pokemons favoritos como array
export const selectFavoritePokemons = createSelector([(state: RootState) => state.pokemons.favorites], favorites => Object.values(favorites));
