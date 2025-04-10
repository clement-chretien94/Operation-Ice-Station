import { StationContentData, StationData } from "../types";
import StationContent from "./StationContent";

interface StationProps {
  numStation: number;
  stationMissionData: StationData;
  stationContent: StationContentData;
  setNextYear: () => void;
  setStationContent: (station: number, content: StationContentData) => void;
}

export default function Station({
  numStation,
  stationMissionData,
  stationContent,
  setNextYear,
  setStationContent,
}: StationProps) {
  const updateStationContent = (newContent: StationContentData) => {
    setStationContent(numStation, newContent); // Met à jour le contenu de la station actuelle
  };

  const handleNextYear = () => {
    setNextYear();
    alert("Année suivante !");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-4 rounded shadow-md w-1/2">
        <div className="flex justify-between mb-4 p-4 bg-gray-200 rounded">
          {/* Mettre des vraies valeurs ici */}
          <p>Bien-être: 30%</p>
          <p>Sécurité: 10%</p>
          <p>Écologie: 50%</p>
        </div>
        <h2 className="text-xl font-bold mb-4">
          {stationMissionData.operationName}
        </h2>
        <p>Nombre de personnes: {stationMissionData.nbPersonnes}</p>
        <p>Argent: {stationMissionData.money} €</p>
        <p>Mission: {stationMissionData.mission.join(", ")}</p>
        <button
          onClick={handleNextYear}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Passer à l'année suivante
        </button>
      </div>
      <StationContent
        stationContent={stationContent}
        updateStationContent={updateStationContent}
      />
    </div>
  );
}
