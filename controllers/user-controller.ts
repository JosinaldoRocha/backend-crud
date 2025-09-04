import { type Request, type Response } from "express";
import { usersArray, type User } from "../models/user.js";

export const getUsers = (req: Request, res: Response) => {
  res.send({ message: "Lista de usuários", value: usersArray });
};

export const createUser = (req: Request, res: Response) => {
  const { id, name, age, occupation } = req.body as User;
  usersArray.push({ id, name, age, occupation });
  res.send({ message: "Usuário criado com sucesso.", value: usersArray });
};

export const updateUser = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, age, occupation } = req.body;

  const user = usersArray.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

  user.name = name;
  user.age = age;
  user.occupation = occupation;

  res.status(200).json({ message: "Usuário atualizado com sucesso" });
};

export const patchUser = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, age, occupation } = req.body;

  const user = usersArray.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (occupation !== undefined) user.occupation = occupation;

  res.status(200).json({ message: "Usuário atualizado com sucesso" });
};

export const deleteUser = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = usersArray.findIndex((u) => u.id === id);

  if (index === -1)
    return res.status(404).send({ message: "Usuário não encontrado" });

  const deleted = usersArray.splice(index, 1);

  res.send({ message: "Usuário deletado com sucesso", value: deleted });
};
