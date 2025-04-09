import { Module } from "../types";

interface StationContentItemProps {
  title: string;
  data: Module[];
  onUpdate: (data: Module[]) => void;
}

export default function StationContentItem({
  title,
  data,
  onUpdate,
}: StationContentItemProps) {
  const handleAddModule = () => {
    const newModule: Module = {
      title: "Nouveau module",
      description: "Description du module",
      cost: 0,
      lvl: 1,
      nbEquipement: 0,
      type: "Type",
    };
    onUpdate([...data, newModule]);
  };

  const handleIncrementModule = (index: number) => {
    const updatedData = data.map((module, i) =>
      i === index ? { ...module, lvl: module.lvl + 1 } : module
    );
    onUpdate(updatedData);
  };

  const handleDeleteModule = (index: number) => {
    const updatedData = data.filter((_, i) => i !== index);
    onUpdate(updatedData);
  };

  return (
    <div className="bg-gray-100 p-4 rounded shadow-md">
      <h4 className="text-lg font-bold mb-2">{title}</h4>
      <div className="flex flex-wrap gap-4">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-2 p-2 w-48 h-48 bg-white rounded shadow-sm"
          >
            <h5 className="font-semibold">{item.title}</h5>
            <p>{item.description}</p>
            <p>Coût: {item.cost} €</p>
            <p>Niveau: {item.lvl}</p>
            <p>Type: {item.type}</p>
            <button
              className="text-green-500 hover:text-green-700"
              onClick={() => handleIncrementModule(index)}
            >
              Augmenter Niveau
            </button>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={() => handleDeleteModule(index)}
            >
              Supprimer
            </button>
          </div>
        ))}
        <button
          className="p-2 w-48 h-48 border-blue-500 border-4 rounded shadow-sm text-4xl hover:bg-blue-100"
          onClick={handleAddModule}
        >
          +
        </button>
      </div>
    </div>
  );
}
