import { useEffect, useState } from "react";
import axios from "axios";
import { getBrands } from "../../services/brandService";

const API_URL = "http://127.0.0.1:8000/api/wrestlers/";

interface Brand {
  id: number;
  name: string;
}

interface Props {
  onCreated: () => void;
}

function WrestlerForm({ onCreated }: Props) {
  const [brands, setBrands] = useState<Brand[]>([]);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    ring_name: "",
    real_name: "",
    nickname: "",

    age: 25,
    gender: "MALE",
    alignment: "FACE",

    brand: "",

    mic_skill: 50,
    in_ring_skill: 50,
    charisma: 50,
    stamina: 50,
    technical_skill: 50,
    hardcore_skill: 50,
    aerial_skill: 50,

    popularity: 50,
    morale: 50,

    injured: false,
    injury_days_remaining: 0,

    active: true,
    retired: false,

    salary: 1000,
    merchandise_sales: 0,

    contract_end_date: "",

    wins: 0,
    losses: 0,
  });

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const data = await getBrands();

        setBrands(data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log(error.response?.data);
        }

        console.error(error);
      }
    };

    fetchBrands();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const target = e.target;

    let value: any;

    // Checkbox
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      value = target.checked;
    }

    // Number input
    else if (target instanceof HTMLInputElement && target.type === "number") {
      value = Number(target.value);
    }

    // Everything else
    else {
      value = target.value;
    }

    setFormData({
      ...formData,
      [target.name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post(API_URL, {
        ...formData,
        brand: formData.brand || null,
        contract_end_date: formData.contract_end_date || null,
      });

      onCreated();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data);
      }

      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8"
    >
      <h2 className="text-3xl font-bold mb-6 text-red-500">Create Wrestler</h2>

      {/* Identity */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Identity</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            name="ring_name"
            placeholder="Ring Name"
            value={formData.ring_name}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="real_name"
            placeholder="Real Name"
            value={formData.real_name}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />

          <input
            type="text"
            name="nickname"
            placeholder="Nickname"
            value={formData.nickname}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />
        </div>
      </div>

      {/* Character */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Character</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          >
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>

          <select
            name="alignment"
            value={formData.alignment}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          >
            <option value="FACE">Face</option>
            <option value="HEEL">Heel</option>
            <option value="TWEENER">Tweener</option>
          </select>

          <select
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          >
            <option value="">Free Agent</option>

            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Skills</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "mic_skill",
            "in_ring_skill",
            "charisma",
            "stamina",
            "technical_skill",
            "hardcore_skill",
            "aerial_skill",
            "popularity",
            "morale",
          ].map((field) => (
            <div key={field}>
              <label className="block mb-1 capitalize text-sm">
                {field.replaceAll("_", " ")}
              </label>

              <input
                type="number"
                name={field}
                value={(formData as any)[field]}
                onChange={handleChange}
                className="bg-zinc-800 p-3 rounded-lg w-full"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Business */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Business</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />

          <input
            type="number"
            name="merchandise_sales"
            placeholder="Merchandise Sales"
            value={formData.merchandise_sales}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />

          <input
            type="date"
            name="contract_end_date"
            value={formData.contract_end_date}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />
        </div>
      </div>

      {/* Career */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Career</h3>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            name="wins"
            placeholder="Wins"
            value={formData.wins}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />

          <input
            type="number"
            name="losses"
            placeholder="Losses"
            value={formData.losses}
            onChange={handleChange}
            className="bg-zinc-800 p-3 rounded-lg"
          />
        </div>
      </div>

      {/* Status */}
      <div className="mb-6 flex gap-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="injured"
            checked={formData.injured}
            onChange={handleChange}
          />
          Injured
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="active"
            checked={formData.active}
            onChange={handleChange}
          />
          Active
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="retired"
            checked={formData.retired}
            onChange={handleChange}
          />
          Retired
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold"
      >
        {loading ? "Creating..." : "Create Wrestler"}
      </button>
    </form>
  );
}

export default WrestlerForm;
