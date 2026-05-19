import { useEffect, useMemo, useState } from "react";

import { deleteWrestler, getWrestlers } from "../services/wrestlerService";

import { Wrestler } from "../types/wrestler";

import WrestlerForm from "../components/wrestlers/WrestlerForm";

import WrestlerCard from "../components/wrestlers/WrestlerCard";

function WrestlersPage() {
  const [wrestlers, setWrestlers] = useState<Wrestler[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [alignmentFilter, setAlignmentFilter] = useState("ALL");

  const [sortBy, setSortBy] = useState("popularity");

  const fetchWrestlers = async () => {
    try {
      const data = await getWrestlers();

      setWrestlers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWrestlers();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmed = confirm("Delete this wrestler?");

    if (!confirmed) return;

    try {
      await deleteWrestler(id);

      fetchWrestlers();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredWrestlers = useMemo(() => {
    let data = [...wrestlers];

    // Search
    data = data.filter((wrestler) =>
      wrestler.ring_name.toLowerCase().includes(search.toLowerCase()),
    );

    // Filter
    if (alignmentFilter !== "ALL") {
      data = data.filter((wrestler) => wrestler.alignment === alignmentFilter);
    }

    // Sort
    data.sort((a, b) => {
      if (sortBy === "popularity") {
        return b.popularity - a.popularity;
      }

      if (sortBy === "morale") {
        return b.morale - a.morale;
      }

      if (sortBy === "wins") {
        return b.wins - a.wins;
      }

      return 0;
    });

    return data;
  }, [wrestlers, search, alignmentFilter, sortBy]);

  if (loading) {
    return <div>Loading wrestlers...</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Wrestlers</h1>

      <WrestlerForm onCreated={fetchWrestlers} />

      {/* Controls */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search wrestler..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-zinc-800 p-3 rounded-lg"
          />

          <select
            value={alignmentFilter}
            onChange={(e) => setAlignmentFilter(e.target.value)}
            className="bg-zinc-800 p-3 rounded-lg"
          >
            <option value="ALL">All Alignments</option>

            <option value="FACE">Face</option>

            <option value="HEEL">Heel</option>

            <option value="TWEENER">Tweener</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-zinc-800 p-3 rounded-lg"
          >
            <option value="popularity">Sort by Popularity</option>

            <option value="morale">Sort by Morale</option>

            <option value="wins">Sort by Wins</option>
          </select>
        </div>
      </div>

      {/* Wrestlers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWrestlers.map((wrestler) => (
          <WrestlerCard
            key={wrestler.id}
            wrestler={wrestler}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default WrestlersPage;
