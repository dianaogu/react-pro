import { useState, type SyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@shared/lib/AuthContext";
import styles from './LoginPage.module.css';
import { Button } from "@shared/ui/Button/Button";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://api.v2.react-learning.ru/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Не удалось войти");
      }

      const { accessToken } = data;

      if (!accessToken) {
        throw new Error("Сервер не вернул токен");
      }

      login(accessToken);

      navigate("/profile", { replace: true });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Произошла ошибка при входе",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="example@mail.ru"
            required
            className={styles.marginLeft}
          />
        </label>

        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Введите пароль"
            required
            className={styles.marginLeft}
          />
        </label>

        {error && <p>{error}</p>}

        <Button type="submit" disabled={isLoading} className={styles.button}>
          {isLoading ? "Вход..." : "Войти"}
        </Button>
      </form>
    </div>
  );
}