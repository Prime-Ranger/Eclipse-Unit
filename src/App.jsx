import React, { useState, useMemo } from 'react';

const gamesData = [
  {
    "id": "2048",
    "title": "2048",
    "thumbnail": "https://picsum.photos/seed/2048/400/300",
    "iframeUrl": "https://play2048.co/"
  }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game =>
      game.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Unblocked Games Hub</h1>
      
      {!selectedGame ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <div 
              key={game.id} 
              onClick={() => setSelectedGame(game)}
              className="bg-zinc-900 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-emerald-500 transition-all"
            >
              <img src={game.thumbnail} alt={game.title} className="w-full aspect-video object-cover" referrerPolicy="no-referrer" />
              <div className="p-4">
                <h3 className="font-bold">{game.title}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => setSelectedGame(null)}
            className="bg-zinc-800 px-4 py-2 rounded-lg self-start"
          >
            Back to Games
          </button>
          <h2 className="text-2xl font-bold">{selectedGame.title}</h2>
          <div className="aspect-video bg-black rounded-xl overflow-hidden border border-zinc-800">
            <iframe 
              src={selectedGame.iframeUrl} 
              className="w-full h-full border-none"
              allow="fullscreen"
            />
          </div>
        </div>
      )}
    </div>
  );
}
