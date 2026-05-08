// frontend/src/components/StoryCard.js
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function StoryCard({ story, onBookmarkToggle }) {
  const { user } = useAuth();

  const handleBookmark = async () => {
    if (!user) return alert('Please login to bookmark!');
    try {
      await API.post(`/stories/${story._id}/bookmark`);
      if (onBookmarkToggle) onBookmarkToggle();
    } catch (err) {
      console.error(err);
    }
  };

  const isBookmarked = story.bookmarkedBy?.includes(user?.id);

  return (
    <div style={styles.card}>
      <div style={styles.points}>▲ {story.points}</div>
      <div style={styles.content}>
        <a href={story.url} target="_blank" rel="noreferrer" style={styles.title}>
          {story.title}
        </a>
        <div style={styles.meta}>
          by <strong>{story.author}</strong> | {story.postedAt}
        </div>
      </div>
      <button onClick={handleBookmark} style={{
        ...styles.bookmarkBtn,
        background: isBookmarked ? '#ff6600' : '#fff',
        color: isBookmarked ? '#fff' : '#ff6600',
      }}>
        {isBookmarked ? '★ Saved' : '☆ Save'}
      </button>
    </div>
  );
}

const styles = {
  card:        { display:'flex', alignItems:'center', padding:'16px',
                 border:'1px solid #eee', borderRadius:'8px',
                 marginBottom:'12px', background:'#fff' },
  points:      { fontSize:'18px', fontWeight:'bold', color:'#ff6600',
                 minWidth:'60px', textAlign:'center' },
  content:     { flex:1, paddingLeft:'12px' },
  title:       { fontSize:'16px', color:'#333', textDecoration:'none',
                 fontWeight:'600' },
  meta:        { fontSize:'13px', color:'#888', marginTop:'4px' },
  bookmarkBtn: { border:'1px solid #ff6600', padding:'6px 14px',
                 borderRadius:'20px', cursor:'pointer', fontWeight:'500' },
};