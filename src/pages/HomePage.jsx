// pages/HomePage.jsx
import { useEffect, useState } from "react";

export default function HomePage() {
  const [posts, setPosts] = useState([]);

  async function getPosts() {
    // UDSKIFT [dit-projekt-navn] med dit faktiske Firebase projekt navn!
    const url =
      "https://react-vite-spa-firebase-default-rtdb.europe-west1.firebasedatabase.app//posts.json";
    const response = await fetch(url);
    const data = await response.json();

    // Fra objekt til array
    const postsArray = Object.keys(data).map((key) => ({
      id: key,
      ...data[key],
    }));

    console.log("Posts array:", postsArray);
    setPosts(postsArray);
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <section className="page">
      <h1>Mine Posts</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <p>{post.caption}</p>
        </div>
      ))}
    </section>
  );
}
