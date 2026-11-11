import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./paginas/Home";

import Consulta from "./paginas/Consulta";
import Visualizar from "./paginas/Visualizar";
import Cadastro from "./paginas/Cadastro";
import Alteracao from "./paginas/Alteracao";
import Exclusao from "./paginas/Exclusao";

import Professores from "./paginas/Professores";
import Disciplinas from "./paginas/Disciplinas";
import Notas from "./paginas/Notas";
import Relatorio from "./paginas/Relatorio";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rota Inicial */}
                <Route path="/" element={<Home />} />

                {/* Rotas de CRUD */}
                <Route path="/consulta" element={<Consulta />} />
                <Route path="/visualizar/:codigo" element={<Visualizar />} />
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/alteracao/:codigo" element={<Alteracao />} />
                <Route path="/exclusao/:codigo" element={<Exclusao />} />

                {/* Rotas de Professores (Geral e Específica) */}
                <Route path="/professores" element={<Professores />} />
                <Route path="/professores/:codigo" element={<Professores />} />

                {/* Rotas de Disciplinas (Geral e Específica) */}
                <Route path="/disciplinas" element={<Disciplinas />} />
                <Route path="/disciplinas/:codigo" element={<Disciplinas />} />

                {/* Rotas de Notas (Geral e Específica) */}
                <Route path="/notas" element={<Notas />} />
                <Route path="/notas/:codigo" element={<Notas />} />

                {/* Rotas de Relatório (Geral e Específica) */}
                <Route path="/relatorio" element={<Relatorio />} />
                <Route path="/relatorio/:codigo" element={<Relatorio />} />

               
            </Routes>
        </BrowserRouter>
    );
}
