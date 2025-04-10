import { kpi, Module, ModuleType, ModuleTypeSubModules, StationContentData, StationData } from "../types";
import StationContent from "./StationContent";

interface StationProps {
  numStation: number;
  stationMissionData: StationData;
  stationContent: StationContentData;
  setStationContent: (station: number, content: StationContentData) => void;
}

export default function Station({
  numStation,
  stationMissionData,
  stationContent,
  setStationContent,
}: StationProps) {
  const updateStationContent = (newContent: StationContentData) => {
    setStationContent(numStation, newContent); // Met à jour le contenu de la station actuelle
  };

  console.log("Station content:", stationContent);
  const availableMoney = Math.trunc(stationMissionData.money - stationContent.reduce((acc, module) => acc + module.cost + ((module.lvl - 1) * 0.1 * module.cost) , 0));
  const performance = {
    
    [kpi.wellbeing]: (stationContent
      .reduce((acc: number, module) => acc + (module.presencePoint?.[kpi.wellbeing] || 0), 0)
      + stationContent
      .reduce((acc: number, module) => acc + (module.upgradePoint?.[kpi.wellbeing] || 0) * (module.lvl - 1), 0) / stationMissionData.nbPersonnes),

    [kpi.security]:  (stationContent
    .reduce((acc: number, module) => acc + (module.presencePoint?.[kpi.security] || 0), 0)
    + stationContent
    .reduce((acc: number, module) => acc + (module.upgradePoint?.[kpi.security] || 0) * (module.lvl - 1), 0) / stationMissionData.nbPersonnes),

    [kpi.ecology]:  (stationContent
    .reduce((acc: number, module) => acc + (module.presencePoint?.[kpi.ecology] || 0), 0)
    + stationContent
    .reduce((acc: number, module) => acc + (module.upgradePoint?.[kpi.ecology] || 0) * (module.lvl - 1), 0) / stationMissionData.nbPersonnes),

    [kpi.efficiency]:  (stationContent
      .reduce((acc: number, module) => acc + (module.presencePoint?.[kpi.efficiency] || 0), 0)
      + stationContent
      .reduce((acc: number, module) => acc + (module.upgradePoint?.[kpi.efficiency] || 0) * (module.lvl - 1), 0) / stationMissionData.nbPersonnes),
  }
  console.log("Performance:", performance);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-4 rounded shadow-md w-1/2">
        <div className="flex justify-between mb-4 p-4 bg-gray-200 rounded">
          {/* Mettre des vrai valeurs ici */}
          <p>Bien-être: {performance[kpi.wellbeing]}%</p>
          <p>Sécurité: {performance[kpi.security]}%</p>
          <p>Écologie: {performance[kpi.ecology]}%</p>
          <p>Efficacité: {performance[kpi.efficiency]}%</p>
        </div>
        <h2 className="text-xl font-bold mb-4">
          {stationMissionData.operationName}
        </h2>
        <p>Nombre de personnes: {stationMissionData.nbPersonnes}</p>
        <p>Argent: {availableMoney} €</p>
        <p>Mission: {stationMissionData.mission.join(", ")}</p>

      </div>
      <StationContent
        availableMoney={availableMoney}
        stationContent={stationContent}
        updateStationContent={updateStationContent}
      />
    </div>
  );
}
