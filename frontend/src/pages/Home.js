// frontend/src/pages/Home.js
import { useEffect, useState } from 'react';
import API from '../api/axios';
import StoryCard from '../components/StoryCard';

export default function Home() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]       = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchStories = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(`/stories?page=${page}&limit=10`);
      setStories(data.stories);
      setTotalPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStories(); }, [page]);

  return (
    <div style={styles.container}>
      <h2>Top Hacker News Stories</h2>
      {loading ? <p>Loading...</p> : (
        <>
          {stories.map(s => (
            <StoryCard key={s._id} story={s} onBookmarkToggle={fetchStories} />
          ))}
          <div style={styles.pagination}>
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
            <span> Page {page} of {totalPages} </span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container:  { maxWidth:'800px', margin:'24px auto', padding:'0 16px' },
  pagination: { display:'flex', justifyContent:'center', gap:'16px',
                alignItems:'center', marginTop:'24px' },
};