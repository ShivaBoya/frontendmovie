import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/BrowsePage.css'; // Reusing styles

const GenresPage = () => {
    const genres = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror', 'Romance', 'Thriller', 'Adventure', 'Crime', 'Fantasy'];

    return (
        <div className="browse-page">
            <div className="browse-header">
                <div className="header-content">
                    <h1>Browse by Genre</h1>
                </div>
                <div className="header-actions">
                    <Link to="/" className="back-link">← Back to Home</Link>
                </div>
            </div>

            <div className="movies-grid">
                {genres.map(genre => (
                    <Link key={genre} to={`/browse?genre=${genre.toLowerCase()}`} className="movie-card" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '150px', background: '#222', borderRadius: '15px', border: '1px solid #333', fontSize: '1.5rem', fontWeight: 'bold', color: 'white', transition: 'all 0.3s' }}>
                        {genre}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default GenresPage;
