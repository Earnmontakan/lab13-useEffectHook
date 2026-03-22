import { useState, useEffect } from "react";

export default function InfiniteScroll() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Fetch data function
  const fetchPosts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
      );
      const data = await response.json();

      if (data.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prevPosts) => {
          // Use Map to filter out duplicates based on id
          const newPosts = [...prevPosts, ...data];
          const uniquePostsMap = new Map();
          newPosts.forEach((post) => uniquePostsMap.set(post.id, post));
          return Array.from(uniquePostsMap.values());
        });
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  // 1. Initial load & load on page change
  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  // 2. Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      // Check if user has scrolled to the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 100 &&
        !loading &&
        hasMore
      ) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>📜 Infinite Scroll Posts (Total: {posts.length})</h2>
      <p style={{ color: "#666" }}>Scroll down to load more posts...</p>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            margin: "15px 0",
            borderRadius: "8px",
            backgroundColor: "#fff",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          }}
        >
          <h4 style={{ margin: "0 0 10px 0" }}>
            {post.id}. {post.title}
          </h4>
          <p style={{ margin: 0 }}>{post.body}</p>
        </div>
      ))}

      {loading && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <p style={{ fontSize: "18px" }}>⏳ Loading more posts...</p>
        </div>
      )}

      {!hasMore && (
        <div style={{ textAlign: "center", padding: "20px", color: "#888" }}>
          <p>You have reached the end of the list!</p>
        </div>
      )}
    </div>
  );
}
