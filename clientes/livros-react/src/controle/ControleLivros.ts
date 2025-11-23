import { Livro } from "../model/Livro";

const baseURL = "http://localhost:3030/livros";

export default class ControleLivros {
  async obterLivros(): Promise<Livro[]> {
    const resp = await fetch(baseURL);
    return await resp.json();
  }

  async excluir(id: string): Promise<boolean> {
    const resp = await fetch(`${baseURL}/${id}`, { method: "DELETE" });
    return resp.ok;
  }

  async incluir(livro: Livro): Promise<boolean> {
 
    const livroMongo = {
      titulo: livro.titulo,
      codEditora: livro.codEditora,
      resumo: livro.resumo,
      autores: livro.autores
    };

    const resp = await fetch(baseURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(livroMongo), // Enviamos o objeto limpo
    });

 return resp.ok;
  }
}