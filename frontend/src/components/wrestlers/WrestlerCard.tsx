import { Wrestler } from "../../types/wrestler";

interface Props {
  wrestler: Wrestler;
  onDelete: (id: number) => void;
}

function WrestlerCard({ wrestler, onDelete }: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-red-400">
            {wrestler.ring_name}
          </h2>

          <p className="text-zinc-400">{wrestler.brand_name || "Free Agent"}</p>
        </div>

        <span
          className={`
            px-3 py-1 rounded-full text-xs font-bold
            ${
              wrestler.alignment === "FACE"
                ? "bg-blue-600"
                : wrestler.alignment === "HEEL"
                  ? "bg-red-600"
                  : "bg-yellow-600"
            }
          `}
        >
          {wrestler.alignment}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <p>Popularity: {wrestler.popularity}</p>

        <p>Morale: {wrestler.morale}</p>

        <p>
          Record: {wrestler.wins} - {wrestler.losses}
        </p>

        <p>Mic Skill: {wrestler.mic_skill}</p>

        <p>In Ring: {wrestler.in_ring_skill}</p>
      </div>

      <div className="flex gap-2 mt-6">
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-bold">
          Edit
        </button>

        <button
          onClick={() => onDelete(wrestler.id)}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-bold"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default WrestlerCard;
