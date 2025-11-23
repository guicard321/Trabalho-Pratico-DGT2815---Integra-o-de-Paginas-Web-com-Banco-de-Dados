import type { NextPage } from 'next';
import React, { useState } from 'react';
import styles from '../styles/Home.module.css';
import Head from 'next/head';
import { Menu } from '../componentes/Menu';
import { useRouter } from 'next/router';
import ControleEditora from '../classes/controle/ControleEditora';
import ControleLivros from '../classes/controle/ControleLivros';
import Livro from '../classes/modelo/Livro';

const controleEditora = new ControleEditora();
const controleLivros = new ControleLivros();

const LivroDados: NextPage = () => {

    const opcoes = controleEditora.getEditoras().map(ed => ({valor: ed.codEditora, texto: ed.nome}));
    
    const [titulo, setTitulo] = useState("");
    const [resumo, setResumo] = useState("");
    const [autores, setAutores] = useState("");
    const [codEditora, setCodEditora] = useState(opcoes[0].valor);
    
    const router = useRouter();

    const tratarCombo = (evento: React.ChangeEvent<HTMLSelectElement>) => {
        setCodEditora(Number(evento.target.value));
    }

    const incluir = (evento: React.FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        
        const livro = new Livro("", codEditora, titulo, resumo, autores.split('\n'));
        
        controleLivros.incluir(livro).then(() => {
            router.push('/LivroLista');
        });
    }

    return (
        <div className={styles.container}>
            <Head>
                <title>Loja Next</title>
            </Head>
            <Menu />
            <main className={styles.main}>
                <h1 className={styles.title}>Dados do Livro</h1>
                <form onSubmit={incluir}>
                    <div className="mb-3">
                        <label className="form-label">Título</label>
                        <input className="form-control" type="text" value={titulo} onChange={e => setTitulo(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Resumo</label>
                        <textarea className="form-control" value={resumo} onChange={e => setResumo(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Editora</label>
                        <select className="form-select" value={codEditora} onChange={tratarCombo}>
                            {opcoes.map(opcao => (
                                <option key={opcao.valor} value={opcao.valor}>
                                    {opcao.texto}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Autores (1 por linha)</label>
                        <textarea className="form-control" value={autores} onChange={e => setAutores(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-primary">Salvar Dados</button>
                </form>
            </main>
        </div>
    );
}

export default LivroDados;