import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import RichTextEditor from '../components/RichTextEditor';

function EditPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [canEdit, setCanEdit] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  const apiUrl = 'https://blogspace-api-db7u.onrender.com/api/posts';

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`${apiUrl}/${id}`);
        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message);
          return;
        }

        const user = JSON.parse(sessionStorage.getItem('user') || 'null');

        if (!user || data.author?._id !== user.id) {
          setMessage('You can only edit your own posts');
          return;
        }

        setTitle(data.title);
        setContent(data.content);
        setCanEdit(true);
      } catch (error) {
        setMessage('Unable to load the post');
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    setCanEdit(false);
    setMessage('');
    fetchPost();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setMessage('Title and content are required');
      return;
    }
    setSaving(true);
    setMessage('');

    try {
      const token = sessionStorage.getItem('token');

      const response = await fetch(`${apiUrl}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        navigate('/');
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage('Unable to update the post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <div className="auth-card">
        <h2>Edit Post</h2>
        <p>Update your published blog post.</p>

        {loading && <p>Loading post...</p>}

        {message && <p role="status">{message}</p>}

        {!loading && canEdit && (
          <form onSubmit={handleUpdate}>
            <label htmlFor="edit-post-title">Title</label>
            <input
              id="edit-post-title"
              name="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <span id="post-content-label">Content</span>

            <RichTextEditor content={content} onChange={setContent} />

            <button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}

        <button type="button" onClick={() => navigate('/')}>
          Cancel
        </button>
      </div>
    </main>
  );
}

export default EditPost;
