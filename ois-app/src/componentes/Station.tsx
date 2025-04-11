import { useState } from "react";
import { kpi, StationContentData, StationData } from "../types";
import StationContent from "./StationContent";

interface StationProps {
  numStation: number;
  stationMissionData: StationData;
  stationContent: StationContentData;
  setStationContent: (station: number, content: StationContentData) => void;
  moneyLost: number;
  setStationMoneyLost: (station: number, moneyLost: number) => void;
}

export default function Station({
  numStation,
  stationMissionData,
  stationContent,
  setStationContent,
  moneyLost,
  setStationMoneyLost,
}: StationProps) {
  const updateStationContent = (newContent: StationContentData) => {
    setStationContent(numStation, newContent); // Met à jour le contenu de la station actuelle
  };

  const increaseMoneyLost = (moneyLostNow: number) => {
    setStationMoneyLost(numStation, moneyLost + moneyLostNow);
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
    const result = (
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
    return Math.max(result, 0);
  };

  const performance = Object.values(kpi).reduce((acc, keyp) => {
    acc[keyp as kpi] = Math.min(100, calculateKpi(keyp as kpi));
    return acc;
  }, {} as Record<kpi, number>);

  console.log("Performance:", performance);
  return (
    <div className="flex flex-col items-center justify-center ">
      <div className="bg-white p-4 rounded shadow-md w-full m-2 fixed top-12 z-10">
        <h1 className="font-bold mb-4 text-3xl">
          {stationMissionData.operationName}
        </h1>
        <div className="flex justify-between mb-4 p-4 border-black border rounded text-xl">
          <p><i className="fa-solid fa-face-smile text-yellow-600"></i> Bien-être: {performance[kpi.wellbeing].toFixed(2)}%</p>
          <p><i className="fa-solid fa-shield-halved text-blue-600"></i> Sécurité: {performance[kpi.security].toFixed(2)}%</p>
          <p><i className="fa-solid fa-leaf text-green-600"></i> Écologie: {performance[kpi.ecology].toFixed(2)}%</p>
          <p><i className="fa-solid fa-bolt text-yellow-300"></i> Efficacité: {performance[kpi.efficiency].toFixed(2)}%</p>
        </div>
        <div className="flex justify-between mb-4 pl-20 pr-20">
          <p><i className="fa-solid fa-person text"></i> Nombre de personnes: <b>{stationMissionData.nbPersonnes}</b></p>
          <p><i className="fa-solid fa-money-bill"></i> Argent: <b>{availableMoney.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</b> / {stationMissionData.money.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</p>
          <p><i className="fa-solid fa-list"></i> Mission: <b>{stationMissionData.mission.description}</b></p>
        </div>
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
