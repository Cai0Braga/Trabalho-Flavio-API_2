// src/data/servicoUsuario.ts
import { usuarios } from "../dados/listaUsuarios";

export function obterUsuarioPorId(id: number) {
  return usuarios.find((usuario) => usuario.id === id);
}

export function selecionarPorFaixaEtaria(min: number, max: number) {
  return usuarios.filter(
    (usuario) => usuario.idade >= min && usuario.idade <= max,
  );
}
