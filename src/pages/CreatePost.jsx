import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RichTextEditor from '../components/RichTextEditor';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setMessage('');
    setImage(null);

    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      setMessage('Only JPEG, PNG and WebP images are allowed');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image must be smaller than or equal to 5 MB');
      e.target.value = '';
      return;
    }

    setImage(file);
  };
  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setMessage('Title and content are required');
      return;
    }
    setLoading(true);
    setMessage('');

    try {
      const token = sessionStorage.getItem('token');

      let imageUrl = '';

      if (image) {
        const formData = new FormData();
        formData.append('image', image);

        const uploadResponse = await fetch(
          'https://blogspace-api-db7u.onrender.com/api/upload',
          {
            method: 'POST',
            headers: {
              Authorization: 'Bearer ' + token,
            },
            body: formData,
          }
        );

        const uploadData = await uploadResponse.json();

        if (!uploadResponse.ok) {
          setMessage(uploadData.message || 'Image upload failed');
          return;
        }

        imageUrl = uploadData.imageUrl;
      }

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
            image: imageUrl,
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
          <label htmlFor="post-title">Title</label>
          <input
            id="post-title"
            name="title"
            type="text"
            placeholder="Enter post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <span id="post-content-label">Content</span>
          <RichTextEditor content={content} onChange={setContent} />

          <label htmlFor="post-image">Cover Image (Optional)</label>

          <input
            id="post-image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
            disabled={loading}
          />

          {image && <small>Selected image: {image.name}</small>}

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
