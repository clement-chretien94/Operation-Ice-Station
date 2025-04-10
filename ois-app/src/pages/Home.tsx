import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="p-5 bg-sky-200 font-nunito">
      <div className="home p-5 flex">
        <div className="w-1/2 flex flex-col justify-center items-center">
          <img src="/logo_accueil.png" alt="Logo accueil" className="w-2/3" />
          <button
            className="bg-amber-500 shadow-md text-white font-bold py-5 px-4 rounded mt-4 cursor-pointer hover:bg-amber-600 transition duration-300"
            onClick={() => navigate("/stations")}
          >
            COMMENCER L'AVENTURE
          </button>
        </div>

        <div className="w-1/2 flex flex-col justify-center p-10 items-center border-8 border-sky-400 rounded-2xl bg-slate-200">
          <img
            src="/bebe_manchot.webp"
            alt="Bebe Manchot"
            className="w-3/5 mb-4"
          />
          <p className="text-lg text-slate-900 mt-4">
            Vous incarnez un architecte de renommée mondiale, spécialisé dans la
            conception et la construction de structures en milieux extrêmes.
          </p>
          <p className="text-lg text-slate-900 mt-4">
            Grâce à votre expertise, vous êtes contacté par une coalition
            internationale de chercheurs et d'ingénieurs, réunie sous l'égide de
            <i> l'Institut Polaire Français</i>.
          </p>
          <p className="text-lg text-slate-900 mt-4">
            <b>Leur objectif :</b> implanter une première station scientifique
            en Antarctique, capable de résister aux conditions climatiques
            hostiles du continent Austral.
          </p>
          <p className="text-lg text-slate-900 mt-4 text-left">
            <b>Votre mission :</b> concevoir les plans d'une base modulaire,
            autonome et durable, qui servira de point de départ à une série
            d'expéditions scientifiques ambitieuses.
          </p>
          <p className="text-lg text-slate-900 mt-4 text-left">
            <b>
              Réussissez cette première mission avec brio pour en débloquer de
              nouvelles !
            </b>
          </p>
        </div>
      </div>
      <footer className=" text-gray-400 mt-8">
        <div className="flex justify-center items-center">
          {/* <p className="text-lg font-bold">
            Fièrement propulsé par{" "}
            <a
              href="https://aws.amazon.com/fr"
              className="text-amber-500"
              target="_blank"
              rel="noopener noreferrer"
            >
              Amazon Web Services Europe
            </a>
          </p> */}
        </div>
      </footer>
    </div>
  );
}
