import { useEffect, useState } from "react";

function PostManager() {
  // POSTS STATE
  const [posts, setPosts] = useState([]);

  // INPUT STATE
  const [title, setTitle] = useState("");

  // TRACK EDIT MODE
  const [editingId, setEditingId] = useState(null);

  // LOADING STATE
  const [loading, setLoading] = useState(true);

  // ERROR STATE
  const [error, setError] = useState("");

  // FETCH POSTS
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();

        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // ADD POST
  async function addPost(e) {
    e.preventDefault();

    if (!title.trim()) return;

    const newPost = {
      title: title,
      body: "Demo body",
    };

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(newPost),
        },
      );

      const data = await response.json();

      const uniquePost = {
        ...data,
        id: Date.now(),
      };

      // UPDATE UI
      setPosts((prev) => [...prev, uniquePost]);

      setTitle("");
    } catch (err) {
      console.log(err);
    }
  }

  // DELETE POST
  async function deletePost(postId) {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        method: "DELETE",
      });

      setPosts((prev) => prev.filter((post) => post.id !== postId));
    } catch (err) {
      console.log(err);
    }
  }

  // START EDIT
  function startEdit(post) {
    setEditingId(post.id);
    setTitle(post.title);
  }

  // UPDATE POST
  async function editPost(e) {
    e.preventDefault();

    const updatedPost = {
      title: title,
      body: "Updated Body",
    };

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${editingId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(updatedPost),
        },
      );

      const data = await response.json();

      // UPDATE UI
      setPosts((prev) =>
        prev.map((post) =>
          post.id === editingId ? { ...post, title: data.title } : post,
        ),
      );

      setEditingId(null);
      setTitle("");
    } catch (err) {
      console.log(err);
    }
  }

  // LOADING UI
  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  // ERROR UI
  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Post Manager</h1>

      {/* FORM */}
      <form
        onSubmit={editingId ? editPost : addPost}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid gray",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          {editingId ? "Update Post" : "Add Post"}
        </button>
      </form>

      {/* POSTS */}
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3>{post.title}</h3>

          <div
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => startEdit(post)}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => deletePost(post.id)}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostManager;
