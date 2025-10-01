import { useEffect, useState } from "react";

export default function UserAvatar({ uid }) {
  const [user, setUser] = useState({});

  useEffect(() => {
    async function getUser() {
      const url = `https://react-vite-spa-firebase-default-rtdb.europe-west1.firebasedatabase.app/users/${uid}.json`;
      const response = await fetch(url);
      const data = await response.json();
      if (data) {
        setUser(data);
      }
    }
    getUser();
  }, [uid]);

  return (
    <div className="avatar">
      <img
        src={user?.image || "https://placehold.co/50x50.webp"}
        alt={user?.name}
      />
      <span>
        <h3>{user?.name}</h3>
        <p>{user?.title}</p>
      </span>
    </div>
  );
}
