// import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router";
import Nav from "./components/nav.jsx";
import Home from "./pages/Home.jsx";
import View from "./pages/View.jsx";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/view/:slug" element={<View />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
