import Livro from "../modelo/Livro";

const baseURL = "http://localhost:3030/livros";

interface LivroMongo {
    _id: string | null;
    codEditora: number;
    titulo: string;
    resumo: string;
    autores: string[];
}

class ControleLivros {
    
    async obterLivros(): Promise<Array<Livro>> {
        const response = await fetch(baseURL, { method: "GET" });
        const dados = await response.json();
        
        return dados.map((livro: LivroMongo) => new Livro(
            livro._id || "",
            livro.codEditora,
            livro.titulo,
            livro.resumo,
            livro.autores
        ));
    }

    async excluir(codigo: string): Promise<boolean> {
        const response = await fetch(`${baseURL}/${codigo}`, { method: "DELETE" });
        const dados = await response.json();
        return dados.ok;
    }

    async incluir(livro: Livro): Promise<boolean> {
        
        const livroMongo: LivroMongo = {
            _id: null,
            codEditora: livro.codEditora,
            titulo: livro.titulo,
            resumo: livro.resumo,
            autores: livro.autores
        };

        const response = await fetch(baseURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(livroMongo)
        });
        
        const dados = await response.json();
        return dados.ok; 
    }
}

export default ControleLivros;