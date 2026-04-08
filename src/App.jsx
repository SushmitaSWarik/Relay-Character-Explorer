import { Suspense } from "react";
import CharacterList from "./components/CharacterList";
import Loading from "./components/Loading";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200">
      {/* Navbar / Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-black-100">
            Rick & Morty Explorer
          </h1>

          <span className="text-sm text-gray-500">Relay + GraphQL</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Suspense for loading */}
        <Suspense fallback={<Loading />}>
          <CharacterList />
        </Suspense>
      </main>
    </div>
  );
}

