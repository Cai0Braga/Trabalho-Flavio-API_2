import { Request, Response } from "express";
import {
  criarNovoPost,
  atualizarPostParcial,
  deletarPostId,
} from "../logica/negocioPost";

export function criarPost(req: Request, res: Response) {
  const { title, content, authorId } = req.body;

  if (title === undefined || content === undefined || authorId === undefined) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Os campos "title", "content" e "authorId" são obrigatórios.',
    });
  }

  if (typeof authorId !== "number" || authorId <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'O "authorId" deve ser um número inteiro positivo.',
    });
  }

  const resultado = criarNovoPost(title, content, authorId);

  if (!resultado.sucesso) {
    return res.status(400).json(resultado);
  }

  return res.status(201).json(resultado);
}

export function atualizarPost(req: Request, res: Response) {
  if (!req.params.id) {
    return res.status(400).json({
      sucesso: false,
      mensagem: "ID do post é obrigatório.",
    });
  }

  const id = parseInt(req.params.id);
  if (typeof id !== "number" || id <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: "ID inválido.",
    });
  }

  const resultado = atualizarPostParcial(id, req.body);

  if (!resultado.sucesso) {
    if (resultado.mensagem === "Post não encontrado.") {
      return res.status(404).json(resultado);
    }
    return res.status(400).json(resultado);
  }

  return res.status(200).json(resultado);
}

export function deletarPost(req: Request, res: Response) {
  if (!req.params.id) {
    return res.status(400).json({
      sucesso: false,
      mensagem: "ID do post é obrigatório.",
    });
  }

  const idPost = parseInt(req.params.id);
  if (typeof idPost !== "number" || idPost <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: "ID do post inválido.",
    });
  }

  const userIdHeader = req.headers["user-id"];

  if (!userIdHeader) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Header "User-Id" é obrigatório.',
    });
  }

  const idUsuarioRequisitante = parseInt(userIdHeader as string);
  if (typeof idUsuarioRequisitante !== "number" || idUsuarioRequisitante <= 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Header "User-Id" deve ser um número inteiro positivo.',
    });
  }

  const resultado = deletarPostId(idPost, idUsuarioRequisitante);

  if (!resultado.sucesso) {
    if (resultado.mensagem === "Post não encontrado.") {
      return res.status(404).json(resultado);
    }
    if (
      resultado.mensagem === "Você não tem permissão para deletar este post."
    ) {
      return res.status(403).json(resultado);
    }
    return res.status(400).json(resultado);
  }

  return res.status(200).json(resultado);
}
