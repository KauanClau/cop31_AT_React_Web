import { Routes, Route, Link } from "react-router-dom";
import CountriesPage from "./pages/CountriesPage";
import AuthoritiesPage from "./pages/AuthoritiesPage";
import AgendasPage from "./pages/AgendasPage";
import NotFound from "./pages/NotFound";

export default function App(){
  return (
    <div className="app-root">
      <header className="topnav">
        <div className="brand-section">
          <img src="/logo.png" alt="COP31 Logo" className="header-logo" />
          <div className="header-title">COP31</div>
        </div>
        <nav className="main-nav">
          <Link to="/countries">Countries</Link>
          <Link to="/authorities">Authorities</Link>
          <Link to="/agendas">Agenda</Link>
        </nav>
      </header>

      <main className="main-area">
        <Routes>
          <Route path="/" element={<CountriesPage/>} />
          <Route path="/countries" element={<CountriesPage/>} />
          <Route path="/countries/:id" element={<CountriesPage/>} />
          <Route path="/authorities" element={<AuthoritiesPage/>} />
          <Route path="/agendas" element={<AgendasPage/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </main>
    </div>
  );
}
