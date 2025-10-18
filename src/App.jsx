import { useState } from "react";

const actresses = [
  { name: "Neeru Bajwa", image: "/images/neeru.jpg" },
  { name: "Sargun Mehta", image: "/images/sargun.jpg" },
  { name: "Sonam Bajwa", image: "/images/sonam.jpg" },
  { name: "Tania", image: "/images/tania.jpg" },
  { name: "Wamiqa Gabbi", image: "/images/wamiqa.jpg" },
  { name: "Roopi Gill", image: "/images/roopi.jpg" },
  { name: "Nimrit Khaira", image: "/images/nimrit.jpg" },
];

export default function App() {
  const [selected, setSelected] = useState(null);
  const [votes, setVotes] = useState(
    actresses.reduce((acc, a) => {
      acc[a.name] = Math.floor(Math.random() * 50);
      return acc;
    }, {})
  );
  const [hasVoted, setHasVoted] = useState(false);

  const vote = () => {
    if (!selected || hasVoted) return;
    setVotes((prev) => ({
      ...prev,
      [selected]: prev[selected] + 1,
    }));
    setHasVoted(true);
  };

  const watchMovies = () => {
    alert(`Redirecting to latest movies of ${selected}!`);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-5xl w-full text-center space-y-6">
        <h1 className="text-2xl font-extrabold text-pink-500 center">
          🎆 Chaupal Ke Patake 🎆
        </h1>
        <p className="text-gray-400 text-lg">
          Vote for your favourite Punjabi actress this Diwali! ✨
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-6">
          {actresses.map(({ name, image }) => (
            <div
              key={name}
              onClick={() => !hasVoted && setSelected(name)}
              className={`relative rounded-3xl overflow-hidden cursor-pointer border-2 transition-transform duration-200 transform ${
                selected === name
                  ? "border-pink-500 scale-105 shadow-2xl"
                  : "border-gray-700 hover:border-pink-500 hover:scale-105 hover:shadow-lg"
              }`}
            >
              <img
                src={image}
                alt={name}
                className="w-full h-56 object-cover object-top"
              />

              <div className="absolute bottom-0 w-full bg-black/70 p-2 flex justify-between items-center text-sm md:text-base">
                <span className="font-semibold">{name}</span>
                <span className="text-gray-300">{votes[name]} votes</span>
              </div>
            </div>
          ))}
        </div>
{!hasVoted ? (
  <button
    onClick={vote}
    disabled={!selected}
    className="mt-8 px-8 py-3 rounded-xl font-semibold text-lg bg-pink-600 hover:bg-pink-700 transition-colors duration-300"
  >
    Vote Now
  </button>
) : (
  <button
    onClick={() => window.location.href = "https://www.chaupal.com/"}
    className="mt-8 px-8 py-3 rounded-xl font-semibold text-lg bg-green-600 hover:bg-green-700 transition-colors duration-300"
  >
    Watch Their Latest Movies Now 🎬
  </button>
)}
      </div>
    </div>
  );
}
