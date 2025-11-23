import React, { useEffect, useState } from "react";
import { Livro } from "../model/Livro";
import ControleLivros from "../controle/ControleLivros";
import LinhaLivro from "./LinhaLivro";
import { Link } from "react-router-dom";

const controleLivros = new ControleLivros();

const LivroLista: React.FC = () => {
  const [livros, setLivros] = useState<Livro[]>([]);

  const carregarLivros = () => {
    controleLivros.obterLivros().then(setLivros);
  };

  useEffect(() => {
    carregarLivros();
  }, []);

  const excluir = async (id: string) => {
    await controleLivros.excluir(id);
    carregarLivros();
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Lista de Livros</h1>

      <Link to="/dados" className="btn btn-primary mb-3">
        Novo Livro
      </Link>

      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Título</th>
            <th>Editora</th>
            <th>Resumo</th>
            <th>Autores</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {livros.map((livro) => (
            <LinhaLivro key={livro._id} livro={livro} excluir={excluir} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LivroLista;