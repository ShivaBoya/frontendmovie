import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Trash2, CheckCircle, Clock, Calendar, Star, Film, X } from 'lucide-react';

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        year: new Date().getFullYear(),
        director: '',
        genres: '',
        duration: '',
        rating: '',
        poster: ''
    });

    useEffect(() => {
        fetchMovies();
    }, [search]);

    const fetchMovies = async () => {
        try {
            const query = search ? `?search=${search}` : '';
            const response = await api.get(`/movies${query}`);
            // Handle potential response structures
            const data = response.data.data?.movies || response.data.movies || [];
            setMovies(data);
        } catch (error) {
            console.error('Error fetching movies:', error);
            // Don't toast on initial load 404 if empty, but here 404 likely means route not found
            if (error.response?.status !== 404) {
                toast.error('Failed to load movies');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this movie?')) return;
        try {
            await api.delete(`/movies/${id}`);
            setMovies(movies.filter(m => m._id !== id && m.id !== id));
            toast.success('Movie deleted');
        } catch (error) {
            toast.error('Failed to delete movie');
        }
    };

    const handleToggleWatch = async (id) => {
        try {
            const response = await api.put(`/movies/${id}/watch`);
            const updatedMovie = response.data.data?.movie || response.data.movie;
            setMovies(movies.map(m => (m._id === id || m.id === id ? updatedMovie : m)));
            toast.success(updatedMovie.watched ? 'Marked as watched' : 'Marked as unwatched');
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                genres: formData.genres.split(',').map(g => g.trim()),
                year: parseInt(formData.year),
                duration: parseInt(formData.duration),
                rating: formData.rating ? parseFloat(formData.rating) : undefined,
                poster: formData.poster || undefined
            };

            const response = await api.post('/movies', payload);
            const newMovie = response.data.data?.movie || response.data.movie;
            setMovies([newMovie, ...movies]);
            setIsModalOpen(false);
            setFormData({
                title: '',
                description: '',
                year: new Date().getFullYear(),
                director: '',
                genres: '',
                duration: '',
                rating: '',
                poster: ''
            });
            toast.success('Movie added successfully');
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.errors?.[0]?.msg || 'Failed to create movie');
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">My Collection</h1>
                    <p className="text-slate-400 mt-1">Manage and track your movie journey</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search movies..."
                            className="pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 w-full md:w-64 transition-all"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <Link
                        to="/add-movie"
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95 no-underline"
                    >
                        <Plus className="w-5 h-5" />
                        <span>Add Movie</span>
                    </Link>
                </div>
            </div>

            {/* Movie Grid */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
                </div>
            ) : movies.length === 0 ? (
                <div className="text-center py-20 bg-slate-800/30 rounded-3xl border border-slate-700/50 border-dashed">
                    <div className="inline-flex p-4 rounded-full bg-slate-800 mb-4">
                        <Film className="w-8 h-8 text-slate-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white">No movies found</h3>
                    <p className="text-slate-400 mt-2">Start building your collection by adding a movie.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                        {movies.map((movie) => (
                            <motion.div
                                key={movie._id || movie.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-slate-500 transition-all hover:shadow-2xl hover:shadow-cyan-900/20"
                            >
                                {/* Poster Image */}
                                <div className="aspect-[2/3] w-full overflow-hidden bg-slate-900 relative">
                                    <img
                                        src={movie.poster || "https://res.cloudinary.com/demo/image/upload/v1570979130/default-movie-poster.png"}
                                        alt={movie.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/300x450?text=No+Poster"; }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                                    {/* Rating Badge on Image */}
                                    {movie.rating > 0 && (
                                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-amber-500/30">
                                            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                                            <span className="text-amber-400 text-xs font-bold">{movie.rating}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="p-5 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-white leading-tight line-clamp-1" title={movie.title}>
                                                {movie.title}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                                                <span className="bg-slate-700 px-2 py-0.5 rounded-full">{movie.year}</span>
                                                <span>•</span>
                                                <span>{movie.duration} min</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-sm text-slate-400 line-clamp-2 h-10">
                                        {movie.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {movie.genres.map((genre, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-slate-700/50 text-slate-300 rounded-md border border-slate-700">
                                                {genre}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="pt-4 flex items-center justify-between border-t border-slate-700/50 mt-2">
                                        <button
                                            onClick={() => handleToggleWatch(movie._id || movie.id)}
                                            className={`flex items-center gap-2 text-sm font-medium transition-colors ${movie.watched
                                                ? 'text-green-400 hover:text-green-300'
                                                : 'text-slate-400 hover:text-white'
                                                }`}
                                        >
                                            <CheckCircle className={`w-4 h-4 ${movie.watched ? 'fill-green-400/20' : ''}`} />
                                            {movie.watched ? 'Watched' : 'Mark Watched'}
                                        </button>

                                        <button
                                            onClick={() => handleDelete(movie._id || movie.id)}
                                            className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Create Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl p-6 relative my-8"
                    >
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h2 className="text-2xl font-bold text-white mb-6">Add New Movie</h2>

                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Poster URL (Optional)</label>
                                <input
                                    type="url"
                                    placeholder="https://example.com/poster.jpg"
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                    value={formData.poster}
                                    onChange={(e) => setFormData({ ...formData, poster: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Year</label>
                                    <input
                                        type="number"
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                        value={formData.year}
                                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Duration (min)</label>
                                    <input
                                        type="number"
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Director</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                    value={formData.director}
                                    onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Genres (comma separated)</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Action, Sci-Fi, Drama"
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                    value={formData.genres}
                                    onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                                <textarea
                                    required
                                    rows="3"
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none resize-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Rating (0-10)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="10"
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500/50 outline-none"
                                    value={formData.rating}
                                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                                />
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3 rounded-xl transition-all"
                                >
                                    Save Movie
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Movies;
