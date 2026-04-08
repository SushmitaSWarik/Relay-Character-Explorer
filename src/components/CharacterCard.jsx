// export default function CharacterCard({ character }) {
//   return (
//     <div
//       style={{
//         border: "1px solid #ccc",
//         borderRadius: "10px",
//         padding: "10px",
//         width: "200px",
//       }}
//     >
//       <img
//         src={character.image}
//         alt={character.name}
//         style={{ width: "100%", borderRadius: "10px" }}
//       />
//       <h3>{character.name}</h3>
//       <p>Status: {character.status}</p>
//       <p>Species: {character.species}</p>
//       <p>Gender: {character.gender}</p>
//     </div>
//   );
// }

export default function CharacterCard({ character }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      {/* Image */}
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-55 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        {/* Name */}
        <h2 className="text-lg font-semibold text-gray-800">
          {character.name}
        </h2>

        {/* Info */}
        <p className="text-sm text-gray-500">
          {character.species} • {character.gender}
        </p>

        {/* Status Badge */}
        <span
          className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full ${
            character.status === "Alive"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {character.status}
        </span>
      </div>
    </div>
  );
}