import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LivroLista from "./componentes/LivroLista";
import LivroDados from "./componentes/LivroDados";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LivroLista />} />
        <Route path="/dados" element={<LivroDados />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;