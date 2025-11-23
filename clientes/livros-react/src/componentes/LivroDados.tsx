import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ControleLivros from "../controle/ControleLivros";

const LivroDados: React.FC = () => {
  const controleLivros = new ControleLivros();
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [codEditora, setCodEditora] = useState(1);
  const [resumo, setResumo] = useState("");
  const [autores, setAutores] = useState("");

  const incluirLivro = async (event: React.FormEvent) => {
    event.preventDefault();

    const autoresArray = autores
      .split(",")
      .map((autor) => autor.trim())
      .filter((autor) => autor !== "");

    const livroParaEnvio = {
      titulo: titulo,
      codEditora: codEditora,
      resumo: resumo,
      autores: autoresArray,
    };

    const sucesso = await controleLivros.incluir(livroParaEnvio as any);

    if (sucesso) {
      alert("Livro incluído com sucesso!");
      navigate("/");
    } else {
      alert("Erro ao incluir livro.");
    }
  };

  return (
    <div className="container mt-4">
      <h1>Adicionar Livro</h1>
      <form onSubmit={incluirLivro}>
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input
            type="text"
            className="form-control"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Código da Editora</label>
          <input
            type="number"
            className="form-control"
            value={codEditora}
            onChange={(e) => setCodEditora(Number(e.target.value))}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Resumo</label>
          <textarea
            className="form-control"
            rows={4}
            value={resumo}
            onChange={(e) => setResumo(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Autores (separe por vírgula)</label>
          <input
            type="text"
            className="form-control"
            value={autores}
            onChange={(e) => setAutores(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Incluir
        </button>
      </form>
    </div>
  );
};

export default LivroDados;