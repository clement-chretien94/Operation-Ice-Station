import { Module, ModuleType, StationContentData } from "../types";
import StationContentItem from "./StationContentItem";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

interface StationContentProps {
  stationContent: StationContentData;
  availableMoney: number;
  updateStationContent: (content: StationContentData) => void;
  increaseMoneyLost: (moneyLost: number) => void;
}

export default function StationContent({
  stationContent,
  updateStationContent,
  increaseMoneyLost,
  availableMoney
}: StationContentProps) {
  const MySwal = withReactContent(Swal)
  const addStationContent = (newModule: Module) => {
    if (newModule.cost > availableMoney) {
      MySwal.fire({
        title: "Pas assez d'argent",
        text: "Vous ne disposez de plus assez d'argent pour ajouter ce module",
        icon: "error"
      });
      return;
    }
    const updatedContent = [
      ...stationContent,
      newModule,
    ];
    updateStationContent(updatedContent);
  };

  const removeStationContent = (moduleToRemove: Module) => {
    increaseMoneyLost(moduleToRemove.cost * 0.5);
    const updatedContent = stationContent.filter(
      (module) => module !== moduleToRemove
    );
    updateStationContent(updatedContent);
  };

  const upgradeStationContent = async (moduleToUpgrade: Module) => {
    if (moduleToUpgrade.cost * 0.10 > availableMoney) {
      MySwal.fire({
        title: "Pas assez d'argent",
        text: "Vous ne disposez de plus assez d'argent pour améliorer ce module",
        icon: "error"
      });
      return;
    }
    const result = await MySwal.fire({
      title: "Améliorer le module",
      html: "Voulez-vous améliorer le module " + moduleToUpgrade.title + " ?<br/>Cette opération vous coûtera <b>" + Math.trunc(moduleToUpgrade.cost * 0.10).toLocaleString("fr-FR", { style: "currency", currency: "EUR" }) + "</b>",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Améliorer",
      cancelButtonText: "Annuler",
    })
    if (! result.isConfirmed) return;

    const updatedContent = stationContent.map((module) => {
      if (module === moduleToUpgrade) {
        const newLevel = module.lvl + 1;
        if (newLevel > 10) {
          MySwal.fire({
            title: "Niveau maximum atteint",
            text: "Il n'est plus possible d'augmenter le niveau de ce module",
            icon: "error"
          });
          return module;
        }
        return { ...module, lvl: newLevel };
      }
      return module;
    });
    updateStationContent(updatedContent);
  };


  return (
    <div className="bg-white p-4 rounded shadow-md w-3/4 h-1/2 mt-4 overflow-x-auto">
      <h3 className="text-lg font-bold mb-2">Contenu de la station</h3>
      <div className="flex flex-col gap-4">

        <StationContentItem
          title='Hygiène'
          type={ModuleType.hygiene}
          data={stationContent.filter(e => e.type === ModuleType.hygiene)}
          addHandler={addStationContent}
          removeHandler={removeStationContent}
          upgradeHandler={upgradeStationContent}
          icon="restroom"
        />
        <StationContentItem
          title="Repos"
          type={ModuleType.rest}
          data={stationContent.filter(e => e.type === ModuleType.rest)}
          addHandler={addStationContent}
          removeHandler={removeStationContent}
          upgradeHandler={upgradeStationContent}
          icon="bed"
        />
        <StationContentItem
          title="Loisirs"
          type={ModuleType.hobbies}
          data={stationContent.filter(e => e.type === ModuleType.hobbies)}
          addHandler={addStationContent}
          removeHandler={removeStationContent}
          upgradeHandler={upgradeStationContent}
          icon="chess-pawn"
        />
        <StationContentItem
          title="Technique et métier"
          type={ModuleType.technic}
          data={stationContent.filter(e => e.type === ModuleType.technic)}
          addHandler={addStationContent}
          removeHandler={removeStationContent}
          upgradeHandler={upgradeStationContent}
          icon="gears"
        />
        <StationContentItem
          title="Utilitaires"
          type={ModuleType.utilities}
          data={stationContent.filter(e => e.type === ModuleType.utilities)}
          addHandler={addStationContent}
          removeHandler={removeStationContent}
          upgradeHandler={upgradeStationContent}
          icon="lightbulb"
        />
      </div>
    </div>
  );
}
