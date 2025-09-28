export interface Usuario {
  id: number;
  nome: string;
  email: string;
  cargo: "admin" | "user";
  idade: number;
}

export const usuarios: Usuario[] = [
  {
    id: 1,
    nome: "Ana Silva",
    email: "ana@email.com",
    cargo: "admin",
    idade: 28,
  },
  {
    id: 2,
    nome: "Bruno Costa",
    email: "bruno@email.com",
    cargo: "user",
    idade: 32,
  },
  {
    id: 3,
    nome: "Carla Souza",
    email: "carla@email.com",
    cargo: "user",
    idade: 25,
  },
];
