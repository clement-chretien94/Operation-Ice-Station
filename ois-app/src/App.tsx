import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <h1>
              Hello world <i className="fa-brands fa-cloudflare"></i>
            </h1>
          }
        />
        <Route path="/test" element={<h1>Test</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
