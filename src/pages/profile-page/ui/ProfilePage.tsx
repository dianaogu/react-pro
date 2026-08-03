import { useEffect, useState } from "react";

type User = {
  name: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("https://api.v2.react-learning.ru/users/me", {
      headers: {
        Authorization: `${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <div>
      <h1>Профиль</h1>
      <p>Имя пользователя: {user?.name}</p>
    </div>
  );
}