import "./App.css";
import { UserList } from "./UserList";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import type { GetUsersData, UserDetails } from "./types";
import { useState } from "react";

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      name
    }
  }
`;

function App() {
  const [selectedUser, setSelectedUser] = useState<UserDetails>();
  const { data: usersData } = useQuery<GetUsersData>(GET_USERS);
  const users = usersData?.getUsers ?? [];

  return (
    <div className="layout">
      <section className="left">
        <UserList users={users} setSelectedUser={setSelectedUser} />
      </section>
      <section className="right">
        {selectedUser ? (
          <>
            <h1>User Details</h1>
            <p>Name: {selectedUser?.name}</p>
            <p>Age: {selectedUser?.age}</p>
            <p>Is Married?: {selectedUser?.isMarried ? "Yes" : "No"}</p>
          </>
        ) : (
          <></>
        )}
      </section>
    </div>
  );
}

export default App;
