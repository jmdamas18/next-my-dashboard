'use client';

import { useAppSelector } from '@/app/store';
import { selectFavoritePokemons } from '@/app/store/pokemons/pokemons';
import { PokemonGrid } from './PokemonGrid';
// import { useEffect, useState } from 'react';
import { IoHeartOutline } from 'react-icons/io5';

export const FavoritePokemons = () => {
  const favoritePokemons = useAppSelector(selectFavoritePokemons);
  //   const [pokemons, setPokemons] = useState(favoritePokemons);

  //   useEffect(() => {
  //     // console.log({ favoritePokemons });
  //     setPokemons(favoritePokemons);
  //   }, [favoritePokemons]);

  return (
    <>
      {/* <PokemonGrid pokemons={ favoritePokemons } /> */}
      {favoritePokemons.length === 0 ? <NoFavorites /> : <PokemonGrid pokemons={favoritePokemons} />}
    </>
  );
};

export const NoFavorites = () => {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <IoHeartOutline className="text-red-500" size={100} />

      <span className="text-2xl mt-4">No favorites yet</span>
    </div>
  );
};
