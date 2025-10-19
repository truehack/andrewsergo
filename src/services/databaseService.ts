import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from "@capacitor-community/sqlite";

export interface User {
  id: number;
  name: string;
  active: number;
}

const DB_NAME = "myuserdb";

class DatabaseService {
  private sqlite: SQLiteConnection;
  private db: SQLiteDBConnection | null = null;

  constructor() {
    this.sqlite = new SQLiteConnection(CapacitorSQLite);
  }

  // Инициализация базы данных
  async initializePlugin(): Promise<boolean> {
    try {
      // создаем подключение
      this.db = await this.sqlite.createConnection(DB_NAME, false, "no-encryption", 1, false);
      await this.db.open();

      // создаем таблицу
      const schema = `
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          active INTEGER DEFAULT 1
        );
      `;
      await this.db.execute(schema);

      console.log("✅ База данных успешно инициализирована");
      return true;
    } catch (err) {
      console.error("Ошибка инициализации БД:", err);
      return false;
    }
  }

  // Получение всех пользователей
  async getUsers(): Promise<User[]> {
    if (!this.db) return [];
    const result = await this.db.query("SELECT * FROM users;");
    return result.values as User[] || [];
  }

  // Добавление нового пользователя
  async addUser(name: string): Promise<void> {
    if (!this.db) return;
    const query = `INSERT INTO users (name) VALUES ('${name}');`;
    await this.db.execute(query);
  }

  // Обновление активности пользователя
  async updateUserById(id: number, active: number): Promise<void> {
    if (!this.db) return;
    const query = `UPDATE users SET active=${active} WHERE id=${id};`;
    await this.db.execute(query);
  }
}

export const databaseService = new DatabaseService();

