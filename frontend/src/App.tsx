import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.tsx";
import EvolutionPage from "./pages/evolutionPage.tsx";
import CreateComPage from "./pages/CreateComPage";
import "./App.css";

function App() {
  return (
    <>
      <header className="App-header">
        <nav>
          <ul>
            <li className="liste">
              <Link className="bouton" to="/">
                ☠️{" "}
              </Link>
            </li>
            <li>
              <Link className="bouton-com" to="/create">
                Ajouter un commentaire
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<EvolutionPage />} />
        <Route path="/create" element={<CreateComPage />} />
      </Routes>
      <footer>
        <p className="footer">
          {" "}
          &copy; 2026 Luffy Evolution. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
