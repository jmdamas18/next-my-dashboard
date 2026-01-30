import { PokemonGrid, PokemonsResponse, SimplePokemon } from '@/app/pokemons';

export const metadata = {
  title: 'Pokemons',
  description: 'A list of the first 151 Pokemons from the PokeAPI.'
};

const getPokemons = async (limit = 20, offset = 0): Promise<SimplePokemon[]> => {
  const data: PokemonsResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`).then(response => response.json());

  const pokemons = data.results.map(pokemon => ({
    id: pokemon.url.split('/').at(-2)!,
    name: pokemon.name
  }));

  // throw new Error("Function not implemented.");

  return pokemons;
};

export default async function PokemonsPage() {
  const pokemons = await getPokemons(151);

  return (
    <div className="flex flex-col">
      <h1 className="text-3xl my-2">
        List Pokemons <small className="text-blue-500">(static)</small>
      </h1>

      <PokemonGrid pokemons={pokemons} />
    </div>
  );
}
