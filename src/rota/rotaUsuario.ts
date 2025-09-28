import { Router } from "express";
import {
  buscarUsuarioPorId,
  buscarUsuariosPorFaixaEtaria,
  atualizarUsuario,
  limparUsuarios,
} from "../controller/controladorUsuario";

const rotaUsuario = Router();

rotaUsuario.get("/age-range", buscarUsuariosPorFaixaEtaria);
rotaUsuario.get("/:id", buscarUsuarioPorId);

rotaUsuario.put("/:id", atualizarUsuario);
rotaUsuario.delete("/cleanup-inactive", limparUsuarios);

export default rotaUsuario;
