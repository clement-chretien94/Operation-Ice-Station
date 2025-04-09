import { Module, StationContentData } from "../types";
import StationContentItem from "./StationContentItem";

interface StationContentProps {
  stationContent: StationContentData;
  updateStationContent: (content: StationContentData) => void;
}

export default function StationContent({
  stationContent,
  updateStationContent,
}: StationContentProps) {
  const handleUpdateHygiene = (newHygiene: Module[]) => {
    const updatedContent = {
      ...stationContent,
      hygiene: newHygiene,
    };
    updateStationContent(updatedContent);
  };

  const handleUpdateRest = (newRest: Module[]) => {
    const updatedContent = {
      ...stationContent,
      rest: newRest,
    };
    updateStationContent(updatedContent);
  };

  const handleUpdateHobbies = (newHobbies: Module[]) => {
    const updatedContent = {
      ...stationContent,
      hobbies: newHobbies,
    };
    updateStationContent(updatedContent);
  };

  return (
    <div className="bg-white p-4 h-1/2 rounded shadow-md w-1/2 mt-4 overflow-x-auto">
      <h3 className="text-lg font-bold mb-2">Contenu de la station</h3>
      <div className="flex flex-col gap-4">
        <StationContentItem
          title="Hygiène"
          data={stationContent.hygiene}
          onUpdate={handleUpdateHygiene}
        />
        <StationContentItem
          title="Repos"
          data={stationContent.rest}
          onUpdate={handleUpdateRest}
        />
        <StationContentItem
          title="Loisirs"
          data={stationContent.hobbies}
          onUpdate={handleUpdateHobbies}
        />
      </div>
    </div>
  );
}
