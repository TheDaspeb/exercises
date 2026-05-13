import { useEffect, useState } from "react";

const users = [
  { id: 1, name: "Ana", role: "Frontend" },
  { id: 2, name: "Carlos", role: "Backend" },
  { id: 3, name: "Luisa", role: "UX Designer" },
  { id: 4, name: "Pedro", role: "Frontend" },
];

export default function UserSearch() {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      user.name.toLowerCase().includes(searchText) ||
      user.role.toLowerCase().includes(searchText)
    );
  });

  useEffect(() => {
    document.title = `${filteredUsers.length} usuarios encontrados`;
  }, [filteredUsers.length]);

  return (
    <div>
      <h2>Buscador de usuarios</h2>

      <input
        type="text"
        placeholder="Buscar por nombre o rol"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filteredUsers.length === 0 ? (
        <p>No hay usuarios encontrados</p>
      ) : (
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id}>
              {user.name} - {user.role}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}