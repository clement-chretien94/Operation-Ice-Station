import { useState } from "react";
import Station from "../componentes/Station";
import { MissionType, StationContentData, StationData } from "../types";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

export default function Stations() {
  const stationsMission: StationData[] = [
    {
      operationName: "Pinguini",
      nbPersonnes: 5,
      money: 1000000000000000000 ,
      mission: {
        description: "Mission 1",
        type: MissionType.supply,
      },
    },
    {
      operationName: "Pinguini 2",
      nbPersonnes: 10,
      money: 20000000000000,
      mission: {
        description: "Mission 2",
        type: MissionType.freight,
      }
    },
    {
      operationName: "Pinguini 3",
      nbPersonnes: 15,
      money: 3000000000000000000,
      mission: {
        description: "Mission 3",
        type: MissionType.research,
      },
    },
  ];

  const [stationOneContent, setStationOneContent] =
    useState<StationContentData>([]);


  const [stationTwoContent, setStationTwoContent] =
    useState<StationContentData>([]);

  const [stationThreeContent, setStationThreeContent] =
    useState<StationContentData>([]);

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
      <header className="flex justify-between items-center bg-blue-400 text-white p-2 fixed w-full">
        <div className="flex items-center gap-4">
          <img src="/logo_header.png" className="w-50"></img>
          <nav className="flex gap-4">
        <button
          className="p-2 bg-pink-500 rounded cursor-pointer font-bold"
          onClick={() => setNumStation(0)}
        >
          Station 1
        </button>
        <button
          className={`p-2 ${
            year < 1 ? "bg-slate-400" : "bg-pink-500 cursor-pointer"
          } rounded font-bold`}
          onClick={() => setNumStation(1)}
          disabled={year < 1}
        >
          Station 2
        </button>
        <button
          className={`p-2 ${
            year < 2 ? "bg-slate-400" : "bg-pink-500 cursor-pointer"
          } rounded font-bold`}
          onClick={() => setNumStation(2)}
          disabled={year < 2}
        >
          Station 3
        </button>
          </nav>
        </div>
        <button
          disabled={year == 2}
          className={`p-2 font-bold bg-green-600 rounded ${
            year == 2 ? "bg-slate-400" : "bg-blue-500 cursor-pointer"
          }`}
          onClick={() => {
            setNumStation(numStation + 1);
            setNextYear();
            const MySwal = withReactContent(Swal)

            MySwal.fire({
              title: "Nouvelle année,\nNouvelle mission,\nNouvelle station !",
              text: "Mais n'oubliez pas de continuer à bien gérer les stations précédentes !",
              icon: "success"
            });
          }}
        >
          <i className="fa-solid fa-arrow-right"></i> Prochaine année
        </button>
      </header>
      <main className="p-10 bg-sky-200">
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
          setStationContent={setStationContent}
        />
      </main>
    </>
  );
}
