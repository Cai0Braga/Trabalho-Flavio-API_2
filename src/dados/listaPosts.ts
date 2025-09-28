export interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
  createdAt: Date;
  published: boolean;
}

export const posts: Post[] = [
  {
    id: 1,
    title: "Primeiro Post",
    content: "Este é o conteúdo do primeiro post.",
    authorId: 1,
    createdAt: new Date("2024-01-10"),
    published: true,
  },
  {
    id: 2,
    title: "Dicas de TypeScript",
    content: "TypeScript ajuda a escrever código mais seguro e legível.",
    authorId: 2,
    createdAt: new Date("2024-02-15"),
    published: false,
  },
];
