import { BrowserRouter, Routes, Route } from "react-router";
import Stations from "./pages/Stations";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="stations" element={<Stations />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
