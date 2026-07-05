import type { SetStateAction } from "react";
import { useState } from "react";
import type { User, UserDetails, GetUserById, CreateUserData } from "./types";
import { gql } from "@apollo/client";
import { useLazyQuery, useMutation } from "@apollo/client/react";

export interface IUserListProps {
  users: User[];
  setSelectedUser: React.Dispatch<SetStateAction<UserDetails | undefined>>;
}

const GET_USER_DETAILS = gql`
  query GetUserDetails($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      id
      name
      age
      isMarried
    }
  }
`;

export function UserList(props: IUserListProps) {
  const { users, setSelectedUser } = props;

  const [getUserDetails] = useLazyQuery<GetUserById>(GET_USER_DETAILS);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [isMarried, setIsMarried] = useState<boolean | undefined>(undefined);

  const [createUser, { loading: creating }] = useMutation<CreateUserData>(
    CREATE_USER,
    { refetchQueries: ["GetUsers"] },
  );

  async function handleUserOnClick(id: string) {
    const { data } = await getUserDetails({
      variables: { id },
    });

    if (data?.getUserById) {
      setSelectedUser(data.getUserById);
    }
  }

  async function handleNewUser() {
    if (!name.trim() || age === "") {
      return;
    }

    await createUser({
      variables: { name: name.trim(), age: Number(age), isMarried },
    });

    setName("");
    setAge("");
    setIsMarried(undefined);
  }

  return (
    <>
      <div className="new-user">
        <div className="name">
          <label htmlFor="name">Name</label>
          <input
            name="name"
            id="name"
            type="text"
            required
            placeholder="Name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="age">
          <label htmlFor="age">Age</label>
          <input
            name="age"
            id="age"
            type="number"
            required
            placeholder="Age..."
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="married">
          <span>Married</span>
          <input
            name="married"
            id="married-yes"
            type="radio"
            value="yes"
            checked={isMarried === true}
            onChange={() => setIsMarried(true)}
          />
          <label htmlFor="married-yes">Yes</label>

          <input
            name="married"
            id="married-no"
            type="radio"
            value="no"
            checked={isMarried === false}
            onChange={() => setIsMarried(false)}
          />
          <label htmlFor="married-no">No</label>
        </div>

        <button onClick={handleNewUser} disabled={creating}>
          {creating ? "Saving..." : "Save"}
        </button>
      </div>
      <div className="user-list">
        <h1>Users</h1>
        <div className="user-list__grid">
          {users.map((user) => (
            <div
              key={user.id}
              onClick={() => handleUserOnClick(user.id)}
              className="user-card"
              role="button"
            >
              <p className="user-card__name">{user.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
