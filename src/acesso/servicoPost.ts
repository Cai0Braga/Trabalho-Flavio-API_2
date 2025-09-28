import { posts, Post } from "../dados/listaPosts";

export function buscarPosts() {
  return posts;
}

export function buscarPostPorId(id: number) {
  return posts.find((post) => post.id === id);
}

export function adicionarPost(post: Post) {
  posts.push(post);
  return post;
}

export function gerarNovoId() {
  if (posts.length === 0) return 1;
  return Math.max(...posts.map((p) => p.id)) + 1;
}
