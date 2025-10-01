// pages/HomePage.jsx
import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";

export default function HomePage() {
  const [posts, setPosts] = useState([]);

  async function getPosts() {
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
      <section className="grid">
        {posts.map((post) => (
          <PostCard post={post} key={post.id} />
        ))}
      </section>
    </section>
  );
}
