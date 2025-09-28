import { Router } from "express";
import {
  criarPost,
  atualizarPost,
  deletarPost,
} from "../controller/controladorPost";

const rotaPost = Router();

rotaPost.post("/", criarPost);
rotaPost.patch("/:id", atualizarPost);
rotaPost.delete("/:id", deletarPost);

export default rotaPost;
