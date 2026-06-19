import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Imoveis from "./pages/Imoveis";
import Imovel from "./pages/Imovel";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminNovo from "./pages/admin/Novo";
import AdminEditar from "./pages/admin/Editar";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/imoveis" element={<Imoveis />} />
      <Route path="/imovel/:id" element={<Imovel />} />
      <Route path="/comprar" element={<Navigate to="/imoveis?finalidade=venda" replace />} />
      <Route path="/alugar" element={<Navigate to="/imoveis?finalidade=aluguel" replace />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/novo" element={<AdminNovo />} />
      <Route path="/admin/editar/:id" element={<AdminEditar />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
