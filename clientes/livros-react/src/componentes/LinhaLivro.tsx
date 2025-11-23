import React from "react";
import { Livro } from "../model/Livro";

interface Props {
  livro: Livro;
  excluir: (id: string) => void;
}

const LinhaLivro: React.FC<Props> = ({ livro, excluir }) => {
  return (
    <tr>
      <td>{livro.titulo}</td>
      <td>{livro.codEditora}</td>
      <td>{livro.resumo}</td>
      <td>{livro.autores.join(", ")}</td>
      <td>
        <button
  className="btn btn-danger btn-sm" onClick={() => excluir(livro._id!)} // o "!" diz ao TS que sabemos que existe
          >Excluir 
        </button>
      </td>
    </tr>
  );
};

export default LinhaLivro;