import { BrowserRouter, Route, Routes } from "react-router";
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import View from "./pages/View.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";
import SceneLb from "./pages/SceneLb.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/view/:slug" element={<View />} />
        <Route path="/leaderboards" element={<Leaderboard />} />
        <Route path="/leaderboard/:slug" element={<SceneLb />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
