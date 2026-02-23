import { useAuth } from '../context/AuthContext';
import { useArticles } from '../context/ArticlesContext';
import ArticleCard from '../components/ArticleCard';

function AdminPage() {
  const { isAdmin } = useAuth();
  const { getAllUserArticles } = useArticles();

  if (!isAdmin()) {
    return <p>Access denied. You must be an admin to view this page.</p>;
  }

  const allArticles = getAllUserArticles();

  return (
    <div style={{ padding: '2rem' }}>
      <h2>All Users' Saved Articles</h2>

      {Object.keys(allArticles).length === 0 ? (
        <p>No saved articles yet.</p>
      ) : (
        Object.entries(allArticles).map(([username, articles]) => (
          <div key={username} style={{ marginBottom: '2rem' }}>
            <h3>{username}'s Articles</h3>
            {articles.length === 0 ? (
              <p>No saved articles for this user.</p>
            ) : (
              articles.map((article) => (
                <ArticleCard key={article.url} article={article} />
              ))
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default AdminPage;