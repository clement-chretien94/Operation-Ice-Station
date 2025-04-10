import { kpi, MissionType, Module, ModuleType } from "../types";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { ModuleTypeSubModules } from "../modules";

interface StationContentItemProps {
  title: string;
  data: Module[];
  type: ModuleType;
  icon: string;
  addHandler: (data: Module) => void;
  removeHandler: (data: Module) => void;
  upgradeHandler: (data: Module) => void;
}

export default function StationContentItem({
  title,
  data,
  type,
  addHandler,
  removeHandler,
  upgradeHandler,
  icon
}: StationContentItemProps) {
  const MySwal = withReactContent(Swal)
  const handleAddModule = async () => {
    let choices: Record<string, string> = {};
    Object.entries(ModuleTypeSubModules[type]).forEach(([key, value]) => {
      choices[key] = value.name + (" - " + value.cost.toLocaleString("fr-FR", { style: "currency", currency: "EUR" }));
    });
    const swalResult = await MySwal.fire({
      title: "Quel module voulez-vous ajouter ?",
      input: "radio",
      inputOptions: choices,
      
      inputPlaceholder: "Sélectionnez un module",
      showCancelButton: true,
      confirmButtonText: "Ajouter",
      cancelButtonText: "Annuler",
    })
    if (!swalResult.isConfirmed)  return;

    const newModule: Module = {
      title: (ModuleTypeSubModules[type] as Record<string, { name : string }>)[swalResult.value].name,
      description: (ModuleTypeSubModules[type] as Record<string, { description: string }>)[swalResult.value].description,
      cost: (ModuleTypeSubModules[type] as Record<string, { cost: number }>)[swalResult.value].cost,
      presencePoint: (ModuleTypeSubModules[type] as Record<string, { presencePoint: Record<kpi, number> }>)[swalResult.value].presencePoint,
      upgradePoint: (ModuleTypeSubModules[type] as Record<string, { upgradePoint: Record<kpi, number> }>)[swalResult.value].upgradePoint,
      lvl: 1,
      nbEquipement: 0,
      type: type,
      missionTypes: (ModuleTypeSubModules[type] as Record<string, { missionTypes: MissionType[] }>)[swalResult.value].missionTypes,
    };
    addHandler(newModule);
  };

  const handleIncrementModule = async (index: number) => {
    upgradeHandler(data[index]);
  };

  const handleDeleteModule = (index: number) => {
    removeHandler(data[index]);
  };

  return (
    <div className="bg-gray-100 p-4 rounded shadow-md">
      <h4 className="text-lg font-bold mb-2"><i className={"fa-solid fa-" + icon}></i> {title}</h4>
      <div className="flex flex-wrap gap-4">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-2 p-2 w-48 h-48 bg-white rounded shadow-sm"
          >
            <h5 className="font-semibold">{item.title}</h5>
            <p>{item.description}</p>
            <p>Coût: {item.cost.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</p>
            <p>Niveau: {item.lvl}</p>
            <div className="flex justify-between mt-auto">
              <span
                className="text-green-500 hover:text-green-700"
                onClick={() => handleIncrementModule(index)}
              >
                <i className="fa-solid fa-plus cursor-pointer"></i>
              </span>
              <span
                className="text-red-500 hover:text-red-700"
                onClick={() => handleDeleteModule(index)}
              >
                <i className="fa-solid fa-trash-can cursor-pointer"></i>
              </span>
            </div>
          </div>
        ))}
        <button
          className={`p-2 w-48 h-48 border-blue-400 border-4 rounded shadow-sm text-4xl hover:bg-blue-100`}
          onClick={handleAddModule}
        >
          +
        </button>
      </div>
    </div>
  );
}
