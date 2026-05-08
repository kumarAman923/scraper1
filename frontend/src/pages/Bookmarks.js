// frontend/src/pages/Bookmarks.js
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import StoryCard from '../components/StoryCard';
import { useAuth } from '../context/AuthContext';

export default function Bookmarks() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user }              = useAuth();
  const navigate              = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    API.get('/stories/bookmarks')
      .then(({ data }) => setStories(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  const refresh = () => {
    setLoading(true);
    API.get('/stories/bookmarks')
      .then(({ data }) => setStories(data))
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ maxWidth:'800px', margin:'24px auto', padding:'0 16px' }}>
      <h2>My Bookmarks</h2>
      {loading ? <p>Loading...</p> :
        stories.length === 0 ? <p>No bookmarks yet!</p> :
        stories.map(s => <StoryCard key={s._id} story={s} onBookmarkToggle={refresh} />)
      }
    </div>
  );
}