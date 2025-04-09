import { BrowserRouter, Routes, Route } from "react-router";
import Stations from "./pages/Stations";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Bienveue dans l'application OIS</h1>} />
        <Route path="stations" element={<Stations />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
