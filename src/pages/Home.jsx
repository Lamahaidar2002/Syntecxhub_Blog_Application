import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  const currentUser = JSON.parse(sessionStorage.getItem('user') || 'null');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          'https://blogspace-api-db7u.onrender.com/api/posts'
        );

        if (!response.ok) {
          throw new Error('Failed to load posts');
        }

        const data = await response.json();

        setPosts(data);
      } catch (error) {
        setMessage('Unable to load posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleExplore = () => {
    document.getElementById('posts').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    );

    if (!confirmed) return;

    setDeletingId(id);
    setMessage('');

    try {
      const token = sessionStorage.getItem('token');

      const response = await fetch(
        `https://blogspace-api-db7u.onrender.com/api/posts/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: 'Bearer ' + token,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setPosts((previousPosts) =>
          previousPosts.filter((post) => post._id !== id)
        );
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage('Unable to delete the post');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main>
      <section className="hero">
        <h2>Welcome to BlogSpace</h2>

        <p>Discover stories, share ideas, and inspire others.</p>

        <button onClick={handleExplore}>Explore Posts</button>
      </section>

      <section id="posts" className="posts-section">
        <h2>Latest Posts</h2>

        {loading && <p>Loading posts...</p>}

        {message && <p role="status">{message}</p>}

        {!loading && !message && posts.length === 0 && (
          <p>No posts yet. Be the first to publish!</p>
        )}

        <div className="posts-grid">
          {posts.map((post) => (
            <article className="post-card" key={post._id}>
              <h3>{post.title}</h3>

              <p className="post-meta">
                By {post.author?.name || 'Unknown author'}
                {' · '}
                {new Date(post.createdAt).toLocaleDateString()}
              </p>

              <p className="post-content">{post.content}</p>

              {currentUser && currentUser.id === post.author?._id && (
                <div className="post-actions">
                  <button
                    onClick={() => navigate(`/edit-post/${post._id}`)}
                    disabled={deletingId !== null}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(post._id)}
                    disabled={deletingId !== null}
                  >
                    {deletingId === post._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
