import { useState } from "react";
import Station from "../componentes/Station";
import { StationContentData, StationData } from "../types";

export default function Stations() {
  const stationsMission: StationData[] = [
    {
      operationName: "Pinguini",
      nbPersonnes: 5,
      money: 1000,
      mission: ["Mission 1", "Mission 2"],
    },
    {
      operationName: "Pinguini 2",
      nbPersonnes: 10,
      money: 2000,
      mission: ["Mission 3", "Mission 4"],
    },
    {
      operationName: "Pinguini 3",
      nbPersonnes: 15,
      money: 3000,
      mission: ["Mission 5", "Mission 6"],
    },
  ];

  const [stationOneContent, setStationOneContent] =
    useState<StationContentData>({
      hygiene: [],
      rest: [],
      hobbies: [],
    });

  const [stationTwoContent, setStationTwoContent] =
    useState<StationContentData>({
      hygiene: [],
      rest: [],
      hobbies: [],
    });

  const [stationThreeContent, setStationThreeContent] =
    useState<StationContentData>({
      hygiene: [],
      rest: [],
      hobbies: [],
    });

  const [numStation, setNumStation] = useState(0);
  const [year, setYear] = useState(0);

  const setNextYear = () => {
    setYear((prevYear) => prevYear + 1);
  };

  const setStationContent = (station: number, content: StationContentData) => {
    if (station === 0) {
      setStationOneContent(content);
    } else if (station === 1) {
      setStationTwoContent(content);
    } else if (station === 2) {
      setStationThreeContent(content);
    }
  };

  return (
    <>
      <header className="flex justify-between items-center bg-purple-700 text-white p-2">
        <h1>LOGO</h1>
        <nav className="flex gap-4">
          <button
            className="p-2 bg-pink-500 rounded cursor-pointer"
            onClick={() => setNumStation(0)}
          >
            Station 1
          </button>
          <button
            className={`p-2 ${
              year < 1 ? "bg-gray-300" : "bg-pink-500 cursor-pointer"
            } rounded`}
            onClick={() => setNumStation(1)}
            disabled={year < 1}
          >
            Station 2
          </button>
          <button
            className={`p-2 ${
              year < 2 ? "bg-gray-300" : "bg-pink-500 cursor-pointer"
            } rounded`}
            onClick={() => setNumStation(2)}
            disabled={year < 2}
          >
            Station 3
          </button>
        </nav>
      </header>
      <main>
        <Station
          numStation={numStation}
          stationMissionData={stationsMission[numStation]}
          stationContent={
            numStation === 0
              ? stationOneContent
              : numStation === 1
              ? stationTwoContent
              : stationThreeContent
          }
          setNextYear={setNextYear}
          setStationContent={setStationContent}
        />
      </main>
    </>
  );
}
