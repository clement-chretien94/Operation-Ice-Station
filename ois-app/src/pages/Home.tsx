import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home text-center p-5">
      <h1 className="text-4xl text-blue-500 font-bold">
        Welcome to the OIS App
      </h1>
      <img
        src="/bebe_manchot.webp"
        alt="Bebe Manchot"
        className="w-1/3 mx-auto mt-4"
      />
      <p className="text-lg text-gray-600 mt-4 text-left">
        Vous incarnez un architecte de renommée mondiale, spécialisé dans la
        conception et la construction de structures en milieux extrêmes.{" "}
      </p>
      <p className="text-lg text-gray-600 mt-4 text-left">
        Grâce à votre expertise, vous êtes contacté par une coalition
        internationale de chercheurs et d'ingénieurs, réunie sous l'égide de
        l'Institut Polaire National. Leur objectif : implanter une première
        station scientifique en Antarctique, capable de résister aux conditions
        climatiques hostiles du continent Austral.{" "}
      </p>
      <p className="text-lg text-gray-600 mt-4 text-left">
        Votre mission : concevoir les plans d'une base modulaire, autonome et
        durable, qui servira de point de départ à une série d'expéditions
        scientifiques ambitieuses. Réussissez cette première mission avec brio
        pour en débloquer de nouvelles !
      </p>
      <button
        className="bg-blue-500 text-white font-bold py-2 px-4 rounded mt-4 cursor-pointer hover:bg-blue-700 transition duration-300"
        onClick={() => navigate("/stations")}
      >
        Commencer l'aventure
      </button>
    </div>
  );
}
