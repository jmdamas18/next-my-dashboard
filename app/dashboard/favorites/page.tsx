import { FavoritePokemons } from '@/app/pokemons';

export const metadata = {
  title: 'Favorites',
  description: 'A list of your favorite Pokemons from the PokeAPI.'
};

export default async function FavoritesPage() {
  return (
    <div className="flex flex-col h-full">
      <h1 className="text-3xl my-2">
        Favorites Pokemons <small className="text-blue-500">(Global State)</small>
      </h1>

      <FavoritePokemons />
    </div>
  );
}
