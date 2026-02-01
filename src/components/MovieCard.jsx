import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MovieCard({ movie, onPlay, onDelete, onEdit }) {
    const navigate = useNavigate();

    return (
        <div className="relative w-full h-[400px] rounded-xl overflow-hidden bg-[#1f1f1f] cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_50px_rgba(229,9,20,0.5)] group border border-[#333] hover:border-[#e50914]">

            {/* Poster Image */}
            <img
                src={movie.image || 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={movie.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-[0.3]"
                onError={(e) => { e.target.src = "https://via.placeholder.com/300x450?text=No+Image"; }}
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition duration-500"></div>

            {/* Action Buttons Overlay - Centered */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-20">

                <button
                    onClick={(e) => { e.stopPropagation(); onPlay(movie.trailerUrl); }}
                    className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition transform hover:scale-105"
                >
                    <span>▶</span> Play
                </button>

                <button
                    onClick={(e) => { e.stopPropagation(); navigate('/browse'); }}
                    className="flex items-center gap-2 bg-[rgba(109,109,110,0.7)] text-white px-6 py-2 rounded-full font-bold hover:bg-[rgba(109,109,110,0.9)] transition transform hover:scale-105"
                >
                    <span>ℹ</span> More Info
                </button>

                <div className="flex gap-3 mt-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); onEdit(movie); }}
                        className="w-10 h-10 rounded-full bg-blue-600/80 text-white flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition border border-white/20"
                        title="Edit Movie"
                    >
                        ✏
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete(movie._id || movie.id); }}
                        className="w-10 h-10 rounded-full bg-red-600/80 text-white flex items-center justify-center hover:bg-red-600 hover:scale-110 transition border border-white/20"
                        title="Delete Movie"
                    >
                        🗑
                    </button>
                </div>
            </div>

            {/* Floating Movie Info - Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition duration-500 z-10">
                <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md truncate">{movie.name}</h3>
                <p className="text-sm text-gray-300 font-medium flex items-center gap-2">
                    <span className="text-[#46d369] font-bold">⭐ {movie.rating}</span>
                    <span>•</span>
                    <span>{Array.isArray(movie.genres) ? movie.genres[0] : (movie.genre || 'Movie')}</span>
                    <span>•</span>
                    <span>{movie.releaseYear}</span>
                </p>
            </div>

        </div>
    );
}
