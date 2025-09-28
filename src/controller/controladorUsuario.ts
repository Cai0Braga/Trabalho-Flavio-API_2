import { Request, Response } from "express";
import {
  recuperarUsuario,
  obterUsuariosPorFaixaEtaria,
  atualizarUsuarioCompleto,
  limparUsuariosInativos,
} from "../logica/logicaUsuario";

export function buscarUsuarioPorId(req: Request, res: Response) {
  if (!req.params.id) {
    return res.status(404).json({
      sucesso: false,
      mensagem: "Parametro ID faltando",
    });
  }
  const id = parseInt(req.params.id);

  const usuario = recuperarUsuario(id);

  if (!usuario) {
    return res.status(404).json({
      sucesso: false,
      mensagem: "Usuário não encontrado",
    });
  }

  return res.status(200).json({
    sucesso: true,
    mensagem: "Usuário encontrado com sucesso",
    dados: usuario,
  });
}

export function buscarUsuariosPorFaixaEtaria(req: Request, res: Response) {
  const { min, max } = req.query;

  if (!min || !max) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Os parâmetros "min" e "max" são obrigatórios.',
    });
  }

  const minIdade = parseInt(min as string);
  const maxIdade = parseInt(max as string);

  if (
    (minIdade <= 0 && min !== "0") ||
    (maxIdade <= 0 && max !== "0") ||
    minIdade.toString() === "NaN" ||
    maxIdade.toString() === "NaN"
  ) {
    return res.status(400).json({
      sucesso: false,
      mensagem:
        'Os parâmetros "min" e "max" devem ser números inteiros positivos.',
    });
  }

  const resultado = obterUsuariosPorFaixaEtaria(minIdade, maxIdade);

  if (!resultado.sucesso) {
    return res.status(400).json(resultado);
  }

  return res.status(200).json(resultado);
}

export function atualizarUsuario(req: Request, res: Response) {
  if (!req.params.id) {
    res.status(400).json({
      sucesso: false,
      mensagem: "ID do usuário é obrigatório.",
    });
    return;
  }

  const id = parseInt(req.params.id);
  if (typeof id !== "number" || id <= 0) {
    res.status(400).json({
      sucesso: false,
      mensagem: "ID inválido.",
    });
    return;
  }

  const { nome, email, cargo, idade } = req.body;

  if (
    nome === undefined ||
    email === undefined ||
    cargo === undefined ||
    idade === undefined
  ) {
    res.status(400).json({
      sucesso: false,
      mensagem: "Todos os campos (nome, email, cargo, idade) são obrigatórios.",
    });
    return;
  }

  if (typeof idade !== "number") {
    res.status(400).json({
      sucesso: false,
      mensagem: "Idade deve ser um número.",
    });
    return;
  }

  const resultado = atualizarUsuarioCompleto(id, nome, email, cargo, idade);

  if (!resultado.sucesso) {
    if (resultado.mensagem === "Usuário não encontrado.") {
      res.status(404).json(resultado);
      return;
    }
    if (resultado.mensagem === "Email já está em uso por outro usuário.") {
      res.status(409).json(resultado);
      return;
    }
    res.status(400).json(resultado);
    return;
  }

  res.status(200).json(resultado);
  return;
}

export function limparUsuarios(req: Request, res: Response) {
  const { confirm } = req.query;

  if (confirm !== "true") {
    return res.status(400).json({
      sucesso: false,
      mensagem:
        'Parâmetro "confirm=true" é obrigatório para executar esta operação.',
    });
  }

  const resultado = limparUsuariosInativos();

  return res.status(200).json(resultado);
}
