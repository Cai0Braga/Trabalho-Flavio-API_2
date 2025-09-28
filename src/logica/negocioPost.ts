import {
  gerarNovoId,
  adicionarPost,
  buscarPostPorId,
} from "../acesso/servicoPost";
import { obterUsuarioPorId } from "../acesso/servicoUsuario";

import { posts } from "../dados/listaPosts";

export function criarNovoPost(
  title: string,
  content: string,
  authorId: number,
) {
  if (typeof title !== "string" || title.length < 3) {
    return {
      sucesso: false,
      mensagem: "O título deve ter pelo menos 3 caracteres.",
    };
  }

  if (typeof content !== "string" || content.length < 10) {
    return {
      sucesso: false,
      mensagem: "O conteúdo deve ter pelo menos 10 caracteres.",
    };
  }

  const usuario = obterUsuarioPorId(authorId);
  if (!usuario) {
    return {
      sucesso: false,
      mensagem: "Usuário autor não encontrado.",
    };
  }

  const novoPost = {
    id: gerarNovoId(),
    title: title,
    content: content,
    authorId,
    createdAt: new Date(),
    published: false,
  };

  adicionarPost(novoPost);

  return {
    sucesso: true,
    mensagem: "Post criado com sucesso",
    dados: novoPost,
  };
}

export function atualizarPostParcial(id: number, dados: any) {
  const camposPermitidos = ["title", "content", "published"];
  const camposRecebidos = Object.keys(dados);

  for (const campo of camposRecebidos) {
    if (!camposPermitidos.includes(campo)) {
      return {
        sucesso: false,
        mensagem: `Campo "${campo}" não é permitido para atualização.`,
      };
    }
  }

  const post = buscarPostPorId(id);
  if (!post) {
    return {
      sucesso: false,
      mensagem: "Post não encontrado.",
    };
  }

  if (dados.title !== undefined) {
    if (typeof dados.title !== "string" || dados.title.length < 3) {
      return {
        sucesso: false,
        mensagem: "O título deve ter pelo menos 3 caracteres.",
      };
    }
  }

  if (dados.content !== undefined) {
    if (typeof dados.content !== "string" || dados.content.length < 10) {
      return {
        sucesso: false,
        mensagem: "O conteúdo deve ter pelo menos 10 caracteres.",
      };
    }
  }

  if (dados.published !== undefined) {
    if (typeof dados.published !== "boolean") {
      return {
        sucesso: false,
        mensagem: 'O campo "published" deve ser um valor booleano.',
      };
    }
  }

  const postAtualizado = {
    ...post,
    title: dados.title !== undefined ? dados.title : post.title,
    content: dados.content !== undefined ? dados.content : post.content,
    published: dados.published !== undefined ? dados.published : post.published,
  };

  const index = posts.findIndex((p) => p.id === id);
  posts[index] = postAtualizado;

  return {
    sucesso: true,
    mensagem: "Post atualizado com sucesso.",
    dados: postAtualizado,
  };
}

export function deletarPostId(idPost: number, idUsuarioRequisitante: number) {
  const post = buscarPostPorId(idPost);
  if (!post) {
    return {
      sucesso: false,
      mensagem: "Post não encontrado.",
    };
  }

  const usuarioRequisitante = obterUsuarioPorId(idUsuarioRequisitante);
  if (!usuarioRequisitante) {
    return {
      sucesso: false,
      mensagem: "Usuário não encontrado.",
    };
  }

  const ehAutor = post.authorId === idUsuarioRequisitante;
  const ehAdmin = usuarioRequisitante.cargo === "admin";

  if (!ehAutor && !ehAdmin) {
    return {
      sucesso: false,
      mensagem: "Você não tem permissão para deletar este post.",
    };
  }

  const index = posts.findIndex((p) => p.id === idPost);
  const postRemovido = posts.splice(index, 1)[0];

  return {
    sucesso: true,
    mensagem: "Post deletado com sucesso.",
    dados: postRemovido,
  };
}
