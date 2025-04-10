import { useState } from "react";
import { kpi, StationContentData, StationData } from "../types";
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
  const [moneyLost, setMoneyLost] = useState(0);
  const updateStationContent = (newContent: StationContentData) => {
    setStationContent(numStation, newContent); // Met à jour le contenu de la station actuelle
  };

  const increaseMoneyLost = (moneyLostNow: number) => {
    setMoneyLost(moneyLost + moneyLostNow);
  };
  console.log("Station content:", stationContent);
  console.log("Money lost:", moneyLost);
  const availableMoney = Math.trunc(
    stationMissionData.money -
      moneyLost -
      stationContent.reduce(
        (acc, module) =>
          acc + module.cost + (module.lvl - 1) * 0.1 * module.cost,
        0
      )
  );
  const calculateKpi = (keyp: kpi) => {
    console.log("Calculating KPI for:", keyp);
    const content = stationContent.filter((module) =>
      module.missionTypes.includes(stationMissionData.mission.type)
    );
    console.log("Filtered content:", content);
    return (
      content.reduce(
        (acc: number, module) => acc + (module.presencePoint?.[keyp] || 0),
        0
      ) /
        stationMissionData.nbPersonnes +
      content.reduce(
        (acc: number, module) =>
          acc + (module.upgradePoint?.[keyp] || 0) * (module.lvl - 1),
        0
      ) /
        stationMissionData.nbPersonnes
    );
  };

  const performance = Object.values(kpi).reduce((acc, keyp) => {
    acc[keyp as kpi] = Math.min(100, calculateKpi(keyp as kpi));
    return acc;
  }, {} as Record<kpi, number>);

  console.log("Performance:", performance);
  return (
    <div className="flex flex-col items-center justify-center ">
      <div className="bg-white p-4 rounded shadow-md w-full m-2 fixed top-12 z-10">
        <div className="flex justify-between mb-4 p-4 bg-gray-200 rounded">
          {/* Mettre des vrai valeurs ici */}
          <p>
            <i className="fa-solid fa-face-smile"></i> Bien-être:{" "}
            {performance[kpi.wellbeing]}%
          </p>
          <p>
            <i className="fa-solid fa-shield-halved"></i> Sécurité:{" "}
            {performance[kpi.security]}%
          </p>
          <p>
            <i className="fa-solid fa-leaf"></i> Écologie:{" "}
            {performance[kpi.ecology]}%
          </p>
          <p>
            <i className="fa-solid fa-bolt"></i> Efficacité:{" "}
            {performance[kpi.efficiency]}%
          </p>
        </div>
        <h2 className="text-xl font-bold mb-4">
          {stationMissionData.operationName}
        </h2>
        <p>
          <i className="fa-solid fa-person"></i> Nombre de personnes:{" "}
          {stationMissionData.nbPersonnes}
        </p>
        <p>
          <i className="fa-solid fa-money-bill"></i> Argent: {availableMoney} €
          / {stationMissionData.money} €
        </p>
        <p>
          <i className="fa-solid fa-list"></i> Mission:{" "}
          {stationMissionData.mission.description}
        </p>
      </div>
      <div className="m-30"></div>
      <StationContent
        availableMoney={availableMoney}
        stationContent={stationContent}
        updateStationContent={updateStationContent}
        increaseMoneyLost={increaseMoneyLost}
      />
    </div>
  );
}
