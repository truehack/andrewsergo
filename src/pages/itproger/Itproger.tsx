import { useEffect, useState } from "react";
import { databaseService, User } from "../../services/databaseService";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");

  useEffect(() => {
    const init = async () => {
      await databaseService.initializePlugin();
      const data = await databaseService.getUsers();
      setUsers(data);
    };
    init();
  }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    await databaseService.addUser(name.trim());
    const updated = await databaseService.getUsers();
    setUsers(updated);
    setName("");
  };

  const handleToggleActive = async (id: number, active: number) => {
    await databaseService.updateUserById(id, active === 1 ? 0 : 1);
    const updated = await databaseService.getUsers();
    setUsers(updated);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Пользователи</h2>

      <div>
        <input
          type="text"
          placeholder="Имя пользователя"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <button onClick={handleAdd}>Добавить</button>
      </div>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} — {user.active ? "Активен" : "Неактивен"}{" "}
            <button onClick={() => handleToggleActive(user.id, user.active)}>
              Переключить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}









































