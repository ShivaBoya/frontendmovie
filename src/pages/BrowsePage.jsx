import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// import MovieCard from '../components/MovieCard'; // Using generic div structure instead to avoid dependency
import movieAPI from '../services/api';
import '../styles/BrowsePage.css';

const BrowsePage = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // grid or list
    const [sortBy, setSortBy] = useState('name');
    const [filterGenre, setFilterGenre] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showTrailer, setShowTrailer] = useState(null);
    const [editingMovie, setEditingMovie] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

    // Sample data fallback
    const sampleMovies = [
        {
            _id: '1',
            name: 'The Shawshank Redemption',
            genre: 'Drama',
            releaseYear: 1994,
            rating: 9.3,
            runtime: 142,
            description: 'Two imprisoned men bond over a number of years...',
            image: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg',
        }
    ];

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            setLoading(true);
            setError('');
            try {
                const data = await movieAPI.getAllMovies();
                console.log('API Response:', data);

                let processedData = [];
                if (Array.isArray(data)) {
                    processedData = data;
                } else if (data && Array.isArray(data.data)) {
                    processedData = data.data;
                }

                if (processedData.length > 0) {
                    // Normalize data
                    const normalized = processedData.map(m => ({
                        ...m,
                        name: m.title || m.name,
                        genre: Array.isArray(m.genres) ? m.genres[0] : (m.genre || m.genres),
                        releaseYear: m.year || m.releaseYear,
                        rating: m.rating,
                        runtime: m.duration || m.runtime,
                        image: m.poster || m.image,
                        description: m.description
                    }));
                    setMovies(normalized);
                } else {
                    setMovies([]); // Or sampleMovies if we want to force data
                }
            } catch (apiError) {
                console.log('API failed, using sample data:', apiError);
                setMovies(sampleMovies);
                setError('Failed to fetch from API, showing sample data locally.');
            }

        } catch (err) {
            console.error('Error in fetchMovies:', err);
            setError('Failed to load movies.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await movieAPI.deleteMovie(id);
            setMovies(movies.filter(movie => movie._id !== id));
            setShowDeleteConfirm(null);
        } catch (err) {
            console.error('Delete error:', err);
            setError('Failed to delete movie');
        }
    };

    const uniqueGenres = ['all', ...new Set(movies.map(movie => movie.genre).filter(Boolean))];

    const filteredMovies = movies
        .filter(movie => {
            const matchesSearch = searchQuery === '' ||
                movie.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (movie.description && movie.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (movie.genre && movie.genre.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesGenre = filterGenre === 'all' || movie.genre === filterGenre;

            return matchesSearch && matchesGenre;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'year':
                    return b.releaseYear - a.releaseYear;
                case 'rating':
                    return b.rating - a.rating;
                case 'runtime':
                    return b.runtime - a.runtime;
                default:
                    return 0;
            }
        });

    const openTrailer = (trailerUrl) => {
        if (trailerUrl) {
            setShowTrailer(trailerUrl);
        }
    };

    const closeTrailer = () => {
        setShowTrailer(null);
    };


    const confirmDelete = (id) => {
        setShowDeleteConfirm(id);
    };

    const cancelDelete = () => {
        setShowDeleteConfirm(null);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading your movie collection...</p>
            </div>
        );
    }

    return (
        <div className="browse-page">
            {/* Header Section */}
            <div className="browse-header">
                <div className="header-content">
                    <h1>🎬 MovieMaster Collection</h1>
                    <p className="subtitle">
                        You have {movies.length} movies in your collection.
                        {filteredMovies.length !== movies.length && ` Showing ${filteredMovies.length} after filtering.`}
                    </p>
                </div>
                <div className="header-actions">
                    <Link to="/add-movie" className="add-btn">
                        🎥 Add New Movie
                    </Link>
                    <Link to="/" className="back-link">
                        ← Back to Home
                    </Link>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="error-alert">
                    ⚠️ {error}
                    <button onClick={fetchMovies} className="retry-btn">
                        Retry Connection
                    </button>
                </div>
            )}

            {/* Search Bar */}
            <div className="search-section">
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search movies by title, description, or genre..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                    <span className="search-icon">🔍</span>
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="clear-search"
                            title="Clear search"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {/* Controls */}
            <div className="browse-controls">
                <div className="view-controls">
                    <span className="control-label">View as:</span>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    >
                        ◼ Grid View
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    >
                        ☰ List View
                    </button>
                </div>

                <div className="filter-controls">
                    <div className="filter-group">
                        <label htmlFor="genre-filter">Genre:</label>
                        <select
                            id="genre-filter"
                            value={filterGenre}
                            onChange={(e) => setFilterGenre(e.target.value)}
                            className="filter-select"
                        >
                            {uniqueGenres.map(genre => (
                                <option key={genre} value={genre}>
                                    {genre === 'all' ? 'All Genres' : genre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="sort-by">Sort by:</label>
                        <select
                            id="sort-by"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="filter-select"
                        >
                            <option value="name">Name (A-Z)</option>
                            <option value="year">Year (Newest)</option>
                            <option value="rating">Rating (Highest)</option>
                            <option value="runtime">Runtime (Longest)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Movies Display */}
            {filteredMovies.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">🎥</div>
                    <h3>No movies found</h3>
                    <p>
                        {searchQuery || filterGenre !== 'all'
                            ? 'Try adjusting your search or filter criteria'
                            : 'Your collection is empty. Add your first movie to get started!'
                        }
                    </p>
                    <div className="empty-actions">
                        <Link to="/add-movie" className="add-movie-btn">
                            ➕ Add Your First Movie
                        </Link>
                        {(searchQuery || filterGenre !== 'all') && (
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setFilterGenre('all');
                                }}
                                className="reset-filter-btn"
                            >
                                Clear All Filters
                            </button>
                        )}
                    </div>
                </div>
            ) : (
                <>
                    {/* Grid View */}
                    {viewMode === 'grid' ? (
                        <div className="movies-grid">
                            {filteredMovies.map(movie => (
                                <div key={movie._id} className="movie-card-container">
                                    {/* Inline Movie Card to avoid dependency issues */}
                                    <div className="movie-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#222', borderRadius: '10px', overflow: 'hidden', border: '1px solid #333' }}>
                                        <div style={{ position: 'relative', height: '300px' }}>
                                            <img
                                                src={movie.image || 'https://via.placeholder.com/300x450?text=No+Image'}
                                                alt={movie.name}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                                                }}
                                            />
                                            {movie.rating > 0 && (
                                                <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.7)', padding: '5px 8px', borderRadius: '4px', color: '#ffc107', fontWeight: 'bold' }}>
                                                    ⭐ {movie.rating}
                                                </div>
                                            )}
                                        </div>
                                        <div className="movie-info" style={{ padding: '15px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                            <h3 style={{ margin: '0 0 10px', fontSize: '1.2rem', color: '#fff' }}>{movie.name}</h3>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem', color: '#aaa' }}>
                                                <span>{movie.releaseYear}</span>
                                                <span>{movie.runtime} min</span>
                                            </div>
                                            <div style={{ marginBottom: '10px' }}>
                                                <span className="genre-badge" style={{ background: '#333', color: '#ccc', padding: '3px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>{movie.genre}</span>
                                            </div>
                                            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', paddingTop: '15px', borderTop: '1px solid #444' }}>
                                                <button onClick={() => confirmDelete(movie._id)} style={{ background: 'transparent', border: 'none', color: '#f44336', cursor: 'pointer' }}>🗑 Delete</button>
                                            </div>
                                            {showDeleteConfirm === movie._id && (
                                                <div className="delete-confirmation">
                                                    <p>Delete?</p>
                                                    <div className="delete-confirm-buttons">
                                                        <button onClick={() => handleDelete(movie._id)} className="confirm-delete-btn">Yes</button>
                                                        <button onClick={cancelDelete} className="cancel-delete-btn">No</button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        /* List View */
                        <div className="movies-list">
                            <div className="list-header">
                                <div className="list-column movie-info-col">Movie</div>
                                <div className="list-column">Genre</div>
                                <div className="list-column">Year</div>
                                <div className="list-column">Rating</div>
                                <div className="list-column">Runtime</div>
                                <div className="list-column">Actions</div>
                            </div>
                            {filteredMovies.map(movie => (
                                <div key={movie._id} className="list-item">
                                    <div className="list-cell movie-info">
                                        <div className="movie-thumbnail">
                                            <img
                                                src={movie.image}
                                                alt={movie.name}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = 'https://via.placeholder.com/100x150/333/666?text=No+Image';
                                                }}
                                            />
                                        </div>
                                        <div className="movie-details">
                                            <h4>{movie.name}</h4>
                                            {movie.description && (
                                                <p className="movie-description">{movie.description.substring(0, 100)}...</p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="list-cell movie-genre">
                                        <span className="genre-badge">{movie.genre}</span>
                                    </div>
                                    <div className="list-cell movie-year">
                                        {movie.releaseYear}
                                    </div>
                                    <div className="list-cell movie-rating">
                                        <span className={`rating-badge ${movie.rating >= 8 ? 'excellent' : 'average'}`}>
                                            ⭐ {movie.rating?.toFixed(1)}
                                        </span>
                                    </div>
                                    <div className="list-cell movie-runtime">
                                        <span className="runtime-badge">
                                            ⏱️ {movie.runtime || 'N/A'} min
                                        </span>
                                    </div>
                                    <div className="list-cell movie-actions">
                                        <div className="action-buttons">
                                            <button
                                                onClick={() => confirmDelete(movie._id)}
                                                className="action-btn delete-btn-list"
                                            >
                                                🗑
                                            </button>
                                        </div>
                                        {showDeleteConfirm === movie._id && (
                                            <div className="delete-confirmation">
                                                <p>Delete?</p>
                                                <div className="delete-confirm-buttons">
                                                    <button
                                                        onClick={() => handleDelete(movie._id)}
                                                        className="confirm-delete-btn"
                                                    >
                                                        Yes
                                                    </button>
                                                    <button
                                                        onClick={cancelDelete}
                                                        className="cancel-delete-btn"
                                                    >
                                                        No
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default BrowsePage;
