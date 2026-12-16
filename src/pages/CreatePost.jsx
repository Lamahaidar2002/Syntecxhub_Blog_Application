import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const token = sessionStorage.getItem('token');

      const response = await fetch(
        'https://blogspace-api-db7u.onrender.com/api/posts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
          },
          body: JSON.stringify({
            title,
            content,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        navigate('/');
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage('Unable to connect to the server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="auth-card">
        <h2>Create a Post</h2>
        <p>Share your thoughts with the BlogSpace community.</p>

        <form onSubmit={handleCreatePost}>
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Content</label>
          <textarea
            placeholder="Write your blog post..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Publishing...' : 'Publish Post'}
          </button>

          {message && <p role="status">{message}</p>}
        </form>
      </div>
    </main>
  );
}

export default CreatePost;
