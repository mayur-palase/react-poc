import React from 'react';
import { useQuery as useApolloQuery } from '@apollo/client';
import { GET_USERS } from '../queries';

interface User {
  id: string;
  name: string;
  email: string;
}

interface UsersData {
  users: User[];
}

function UserList(): React.ReactElement {
  const { loading, error, data } = useApolloQuery<UsersData>(GET_USERS);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {data.users.map((user: User) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;