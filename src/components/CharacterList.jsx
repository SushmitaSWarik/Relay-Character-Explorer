import { graphql, useLazyLoadQuery } from "react-relay";
import CharacterCard from "./CharacterCard";

export default function CharacterList() {
  const data = useLazyLoadQuery(
    graphql`
      query CharacterListQuery {
        characters(page: 1) {
          results {
            id
            name
            status
            species
            image
            gender
          }
        }
      }
    `,
    {},
  );

  return (
    <div className="min-h-screen px-6 py-10">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Rick & Morty Explorer
      </h1>

      {/* Center container */}
      <div className="max-w-7xl mx-auto">
        {/* Grid layout */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.characters.results.map(char => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      </div>
    </div>
  );
}