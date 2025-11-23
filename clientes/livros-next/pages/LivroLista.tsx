import type { NextPage } from 'next';
import React, { useState, useEffect } from 'react';
import styles from '../styles/Home.module.css';
import Head from 'next/head';
import { Menu } from '../componentes/Menu';
import { LinhaLivro } from '../componentes/LinhaLivro';
import ControleLivros from '../classes/controle/ControleLivros';
import Livro from '../classes/modelo/Livro';

const controleLivros = new ControleLivros();

const LivroLista: NextPage = () => {
    const [livros, setLivros] = useState<Array<Livro>>([]);
    const [carregado, setCarregado] = useState(false);

    useEffect(() => {
        if (!carregado) {
            controleLivros.obterLivros().then((retorno) => {
                setLivros(retorno);
                setCarregado(true);
            });
        }
    }, [carregado]);

    const excluir = (codigo: string) => {
        controleLivros.excluir(codigo).then(() => {
            setCarregado(false); 
        });
    }

    return (
        <div className={styles.container}>
            <Head>
                <title>Loja Next</title>
            </Head>
            <Menu />
            <main className={styles.main}>
                <h1 className={styles.title}>Catálogo de Livros</h1>
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>Ações</th>
                            <th>Código</th>
                            <th>Título</th>
                            <th>Editora</th>
                            <th>Autores</th>
                        </tr>
                    </thead>
                    <tbody>
                        {livros.map((livro, index) => (
                            <LinhaLivro 
                                key={index} 
                                livro={livro} 
                                excluir={() => excluir(livro.codigo)} 
                            />
                        ))}
                    </tbody>
                </table>
            </main>
        </div>
    );
}

export default LivroLista;