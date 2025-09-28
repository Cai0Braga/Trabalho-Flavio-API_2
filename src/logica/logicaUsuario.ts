// src/business/negocioUsuario.ts
import {
  obterUsuarioPorId,
  selecionarPorFaixaEtaria,
} from "../acesso/servicoUsuario";
import { usuarios } from "../dados/listaUsuarios";
import { posts } from "../dados/listaPosts";

export function recuperarUsuario(id: number) {
  const usuario = obterUsuarioPorId(id);
  return usuario;
}

export function obterUsuariosPorFaixaEtaria(min: number, max: number) {
  if (min < 0 || max < 0 || min > max) {
    return {
      sucesso: false,
      mensagem:
        'Parâmetros inválidos. "min" deve ser menor ou igual a "max", e ambos devem ser positivos.',
    };
  }

  const usuariosFiltrados = selecionarPorFaixaEtaria(min, max);

  return {
    sucesso: true,
    mensagem: "Usuários filtrados com sucesso",
    dados: usuariosFiltrados,
  };
}
export function atualizarUsuarioCompleto(
  id: number,
  nome: string,
  email: string,
  cargo: "admin" | "user",
  idade: number,
) {
  if (typeof nome !== "string" || nome.length === 0) {
    return {
      sucesso: false,
      mensagem: "O nome é obrigatório.",
    };
  }

  if (typeof email !== "string" || email.length === 0) {
    return {
      sucesso: false,
      mensagem: "Email inválido.",
    };
  }

  if (idade <= 0 || !Number.isInteger(idade)) {
    return {
      sucesso: false,
      mensagem: "Idade deve ser um número inteiro positivo.",
    };
  }

  if (cargo !== "admin" && cargo !== "user") {
    return {
      sucesso: false,
      mensagem: 'Cargo deve ser "admin" ou "user".',
    };
  }

  const usuarioExistente = obterUsuarioPorId(id);
  if (!usuarioExistente) {
    return {
      sucesso: false,
      mensagem: "Usuário não encontrado.",
    };
  }

  const emailEmUso = usuarios.find((u) => u.email === email && u.id !== id);
  if (emailEmUso) {
    return {
      sucesso: false,
      mensagem: "Email já está em uso por outro usuário.",
    };
  }

  const index = usuarios.findIndex((u) => u.id === id);
  usuarios[index] = {
    id,
    nome: nome.trim(),
    email: email.trim(),
    cargo,
    idade,
  };

  return {
    sucesso: true,
    mensagem: "Usuário atualizado com sucesso.",
    dados: usuarios[index],
  };
}

export function limparUsuariosInativos() {
  const usuariosRemovidos = [];

  for (let i = usuarios.length - 1; i >= 0; i--) {
    const usuario = usuarios[i];

    if (!usuario) {
      return {
        sucesso: false,
        mensagem: "Sem usuarios.",
        dados: usuariosRemovidos,
      };
    }

    if (usuario.cargo === "admin") {
      continue;
    }

    const temPosts = posts.some((post) => post.authorId === usuario.id);
    if (!temPosts) {
      usuariosRemovidos.push(usuario);
      usuarios.splice(i, 1);
    }
  }

  return {
    sucesso: true,
    mensagem: "Limpeza de usuários inativos concluída.",
    dados: usuariosRemovidos,
  };
}
