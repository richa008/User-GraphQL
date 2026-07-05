export type User = { id: string; name: string };
export type UserDetails = {
  id: string;
  name: string;
  age: number;
  isMarried: boolean;
};
export type GetUsersData = { getUsers: User[] };
export type GetUserById = { getUserById: UserDetails };
export type CreateUserData = { createUser: UserDetails | null };
