import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import movieAPI from '../services/api';
import MovieCard from '../components/MovieCard';
import '../styles/HomePage.css';

const HomePage = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        total: 0,
        averageRating: 0,
        topGenre: '',
        totalRuntime: 0
    });
    const [loadingStats, setLoadingStats] = useState(true);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [movies, setMovies] = useState([]);
    const [user, setUser] = useState('');
    const [showTrailer, setShowTrailer] = useState(false);
    const [currentTrailerUrl, setCurrentTrailerUrl] = useState('');

    const handlePlayClick = (url) => {
        if (url) {
            setCurrentTrailerUrl(url);
            setShowTrailer(true);
        } else {
            console.log('No trailer URL available');
        }
    };

    const closeTrailer = () => {
        setShowTrailer(false);
        setCurrentTrailerUrl('');
    };

    const handleEdit = (movie) => {
        navigate('/add-movie', { state: { movie } });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this movie?')) {
            try {
                // Optimistic UI update
                setMovies(prevMovies => prevMovies.filter(m => (m._id !== id && m.id !== id)));

                // Call API
                await movieAPI.deleteMovie(id);
                // Also update stats if needed, or trigger refresh
                setRefreshTrigger(prev => prev + 1);
            } catch (error) {
                console.error('Error deleting movie:', error);
                // If it was a sample movie (likely ID <= 30), it won't be in DB, so API error is expected.
                // We already removed it from UI, so just log it.
                if (parseInt(id) > 100) { // Assuming real IDs are larger
                    alert('Failed to delete movie from database');
                    // Revert UI if needed, but for now consistent with "sample" behavior
                }
            }
        }
    };

    // FIXED: Rich Sample Data
    const sampleMovies = [
        {
            _id: '1',
            name: 'The Shawshank Redemption',
            genre: 'Drama',
            releaseYear: 1994,
            rating: 9.3,
            runtime: 142,
            description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
            image: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/6hB3S9bIaco'
        },
        {
            _id: '2',
            name: 'The Godfather',
            genre: 'Crime',
            releaseYear: 1972,
            rating: 9.2,
            runtime: 175,
            description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
            image: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/sY1S34973zA'
        },
        {
            _id: '3',
            name: 'The Dark Knight',
            genre: 'Action',
            releaseYear: 2008,
            rating: 9.0,
            runtime: 152,
            description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
            image: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY'
        },
        {
            _id: '4',
            name: 'Inception',
            genre: 'Sci-Fi',
            releaseYear: 2010,
            rating: 8.8,
            runtime: 148,
            description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
            image: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0'
        },
        {
            _id: '5',
            name: 'Pulp Fiction',
            genre: 'Crime',
            releaseYear: 1994,
            rating: 8.9,
            runtime: 154,
            description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
            image: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/s7EdQ4FqbhY'
        },
        {
            _id: '6',
            name: 'Forrest Gump',
            genre: 'Drama',
            releaseYear: 1994,
            rating: 8.8,
            runtime: 142,
            description: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
            image: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/bLvqoHBptjg'
        },
        {
            _id: '7',
            name: 'The Matrix',
            genre: 'Sci-Fi',
            releaseYear: 1999,
            rating: 8.7,
            runtime: 136,
            description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
            image: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/vKQi3bBA1y8'
        },
        {
            _id: '8',
            name: 'Goodfellas',
            genre: 'Crime',
            releaseYear: 1990,
            rating: 8.7,
            runtime: 146,
            description: 'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.',
            image: 'https://m.media-amazon.com/images/M/MV5BY2NkZjEzMDgtN2RjYy00YzM1LWI4ZmQtMjIwYjFjNmI3ZGEwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/qo5jJpHtI1Y'
        },
        {
            _id: '9',
            name: 'The Lord of the Rings: The Fellowship of the Ring',
            genre: 'Fantasy',
            releaseYear: 2001,
            rating: 8.8,
            runtime: 178,
            description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
            image: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/V75dMMIW2B4'
        },
        {
            _id: '10',
            name: 'Fight Club',
            genre: 'Drama',
            releaseYear: 1999,
            rating: 8.8,
            runtime: 139,
            description: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.',
            image: 'https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/qtRKdVHc-cE'
        },
        {
            _id: '11',
            name: 'Interstellar',
            genre: 'Sci-Fi',
            releaseYear: 2014,
            rating: 8.6,
            runtime: 169,
            description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
            image: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E'
        },
        {
            _id: '12',
            name: 'Parasite',
            genre: 'Thriller',
            releaseYear: 2019,
            rating: 8.6,
            runtime: 132,
            description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
            image: 'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY'
        },
        {
            _id: '13',
            name: 'Gladiator',
            genre: 'Action',
            releaseYear: 2000,
            rating: 8.5,
            runtime: 155,
            description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
            image: 'https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/P5ieIbInFpg'
        },
        {
            _id: '14',
            name: 'The Silence of the Lambs',
            genre: 'Thriller',
            releaseYear: 1991,
            rating: 8.6,
            runtime: 118,
            description: 'A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.',
            image: 'https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM1M2ZmMGMwMTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/W6Mm8Sbe__o'
        },
        {
            _id: '15',
            name: 'Saving Private Ryan',
            genre: 'War',
            releaseYear: 1998,
            rating: 8.6,
            runtime: 169,
            description: 'Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed in action.',
            image: 'https://m.media-amazon.com/images/M/MV5BZjhkMDM4MWItZTVjOC00ZDRhLThmYTAtM2I5NzBmNmNlMzI1XkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/9CiW_DgxCnQ'
        },
        {
            _id: '16',
            name: 'The Green Mile',
            genre: 'Drama',
            releaseYear: 1999,
            rating: 8.6,
            runtime: 189,
            description: 'The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.',
            image: 'https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/Ki4haFrqSrw'
        },
        {
            _id: '17',
            name: 'Se7en',
            genre: 'Thriller',
            releaseYear: 1995,
            rating: 8.6,
            runtime: 127,
            description: 'Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.',
            image: 'https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/znmZoVkCjpI'
        },
        {
            _id: '18',
            name: 'The Usual Suspects',
            genre: 'Crime',
            releaseYear: 1995,
            rating: 8.5,
            runtime: 106,
            description: 'A sole survivor tells of the twisty events leading up to a horrific gun battle on a boat, which begin when five criminals meet at a seemingly random police lineup.',
            image: 'https://m.media-amazon.com/images/M/MV5BYTViNjMyNmUtNDFkNC00ZDRlLThmMDUtZDU2YWE4NGI2ZjVmXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/oiXdPolca5w'
        },
        {
            _id: '19',
            name: 'Léon: The Professional',
            genre: 'Action',
            releaseYear: 1994,
            rating: 8.5,
            runtime: 110,
            description: '12-year-old Mathilda is reluctantly taken in by Léon, a professional assassin, after her family is murdered. An unusual relationship forms as she becomes his protégée and learns the assassin\'s trade.',
            image: 'https://m.media-amazon.com/images/M/MV5BODllNWE0MmEtYjUwZi00ZjY3LThmNmQtZjZlMjI2YTZjYmQ0XkEyXkFqcGdeQXVyNTc1NTQxODI@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/aNQqoExfQsg'
        },
        {
            _id: '20',
            name: 'The Prestige',
            genre: 'Drama',
            releaseYear: 2006,
            rating: 8.5,
            runtime: 130,
            description: 'After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.',
            image: 'https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTYwNTM0MzY2._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/ELq7V8vkekI'
        },
        {
            _id: '21',
            name: 'The Departed',
            genre: 'Crime',
            releaseYear: 2006,
            rating: 8.5,
            runtime: 151,
            description: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.',
            image: 'https://m.media-amazon.com/images/M/MV5BMTI1MTY2OTIxNV5BMl5BanBnXkFtZTYwNjQ4NjY3._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/iojhqm0JTW4'
        },
        {
            _id: '22',
            name: 'Whiplash',
            genre: 'Drama',
            releaseYear: 2014,
            rating: 8.5,
            runtime: 106,
            description: 'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student\'s potential.',
            image: 'https://m.media-amazon.com/images/M/MV5BOTA5NDZlZGUtMjAxOS00YTRkLTkwYmMtYWQ0NWEwZDZiNjEzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/7d_jQycdQGo'
        },
        {
            _id: '23',
            name: 'Avengers: Infinity War',
            genre: 'Action',
            releaseYear: 2018,
            rating: 8.4,
            runtime: 149,
            description: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.',
            image: 'https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/6ZfuNTqbHE8'
        },
        {
            _id: '24',
            name: 'Joker',
            genre: 'Drama',
            releaseYear: 2019,
            rating: 8.4,
            runtime: 122,
            description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.',
            image: 'https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY'
        },
        {
            _id: '25',
            name: 'Your Name',
            genre: 'Animation',
            releaseYear: 2016,
            rating: 8.4,
            runtime: 106,
            description: 'Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?',
            image: 'https://m.media-amazon.com/images/M/MV5BODRmZDVmNzUtZDA4ZC00NjhkLWI2M2UtN2M0ZDIzNDcxYThjL2ltYWdlXkEyXkFqcGdeQXVyNTk0MzMzODA@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/xU47nhruN-Q'
        },
        {
            _id: '26',
            name: 'Spirited Away',
            genre: 'Animation',
            releaseYear: 2001,
            rating: 8.6,
            runtime: 125,
            description: 'During her family\'s move to the suburbs, a sullen 10-year - old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
            image: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk'
        },
        {
            _id: '27',
            name: 'The Pianist',
            genre: 'Drama',
            releaseYear: 2002,
            rating: 8.5,
            runtime: 150,
            description: 'A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto of World War II.',
            image: 'https://m.media-amazon.com/images/M/MV5BOWRiZDIxZjktMTA1NC00MDQ2LWEzMjUtMTliZmY3NjQ3ODJiXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/BFwGqLa_oAo'
        },
        {
            _id: '28',
            name: 'Django Unchained',
            genre: 'Drama',
            releaseYear: 2012,
            rating: 8.4,
            runtime: 165,
            description: 'With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.',
            image: 'https://m.media-amazon.com/images/M/MV5BMjIyNTQ5NjQ1OV5BMl5BanBnXkFtZTcwODg1MDU4OA@@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/0fUCuvNlOCg'
        },
        {
            _id: '29',
            name: 'The Lion King',
            genre: 'Animation',
            releaseYear: 1994,
            rating: 8.5,
            runtime: 88,
            description: 'A young lion prince is cast out of his pride by his cruel uncle, who claims he killed his father. While the uncle rules with an iron paw, the prince grows up beyond the savannah, living by a philosophy: No worries for the rest of your days.',
            image: 'https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/4sj1MT05lAA'
        },
        {
            _id: '30',
            name: 'Terminator 2: Judgment Day',
            genre: 'Action',
            releaseYear: 1991,
            rating: 8.6,
            runtime: 137,
            description: 'A cyborg, identical to the one who failed to kill Sarah Connor, must now protect her ten-year-old son John from a more advanced and powerful cyborg.',
            image: 'https://m.media-amazon.com/images/M/MV5BMGU2NzRmZjUtOGUxYS00ZjdjLWEwZWItY2NlM2JhNjkxNTFmXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg',
            trailerUrl: 'https://www.youtube.com/embed/CRRlbK5w8AE'
        }];

    // FIXED: Check authentication on mount
    useEffect(() => {
        const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        const token = localStorage.getItem('token');

        // If ProtectedRoute let us through, we should have a token.
        // But if isAuthenticated flag is missing or logic fails, we must clear token
        // to avoid infinite loop with PublicRoute (which checks for token).
        if (!token || !isAuthenticated) {
            console.log('❌ Invalid session state, clearing and redirecting to login');
            // Clear critical auth items to break the loop
            localStorage.removeItem('token');
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('user');
            navigate('/login');
            return;
        }

        // Get user name from localStorage (now stored by login/signup)
        const storedUser = localStorage.getItem('user');
        let userName = 'Movie Lover';

        if (storedUser) {
            try {
                const userData = JSON.parse(storedUser);
                userName = userData.name || userData.email?.split('@')[0] || localStorage.getItem('userName') || 'Movie Lover';
            } catch (e) {
                console.error('Error parsing user data:', e);
                userName = localStorage.getItem('userName') || 'Movie Lover';
            }
        } else {
            userName = localStorage.getItem('userName') || 'Movie Lover';
        }

        setUser(userName);

        // Fetch movies immediately
        fetchMoviesAndStats();
    }, [refreshTrigger, navigate]);

    const fetchMoviesAndStats = async () => {
        try {
            setLoadingStats(true);
            let moviesData = [];

            try {
                // Try to get movies from API
                const response = await movieAPI.getAllMovies();
                console.log('📊 API Response:', response);

                // Handle different response formats
                if (Array.isArray(response)) {
                    moviesData = response;
                } else if (response && Array.isArray(response.data)) {
                    moviesData = response.data;
                } else if (response && response.data && typeof response.data === 'object') {
                    // If it's an object with movies property
                    moviesData = response.data.movies || [];
                }

                console.log('🎬 Processed movies data:', moviesData);

            } catch (error) {
                console.log('❌ API failed, using sample data:', error);
                moviesData = sampleMovies;
            }

            // If no movies from API or very few (testing mode), use sample movies to populate UI
            if (!moviesData || moviesData.length === 0) {
                console.log('📝 No movies from API, using sample movies');
                moviesData = sampleMovies;
            } else if (moviesData.length < 5) {
                // Optional: If you have very few real movies, you might want to append samples for UI demo
                console.log('📝 Few movies from API, appending samples for demo');
                // Filter out duplicates based on ID or Name if needed, or just append
                const existingIds = new Set(moviesData.map(m => m._id));
                const nonDuplicateSamples = sampleMovies.filter(m => !existingIds.has(m._id));
                moviesData = [...moviesData, ...nonDuplicateSamples];
            }

            console.log('✅ Final movies to display:', moviesData);

            // Ensure data field mapping matches UI expectations (name vs title)
            const normalizedMovies = moviesData.map(m => ({
                ...m,
                name: m.title || m.name, // Ensure 'name' property exists
                image: m.poster || m.image, // Ensure 'image' property exists
                releaseYear: m.year || m.releaseYear,
                runtime: m.duration || m.runtime
            }));

            setMovies(normalizedMovies);

            // Calculate stats
            if (normalizedMovies.length > 0) {
                const totalRating = normalizedMovies.reduce((sum, movie) => sum + (movie.rating || 0), 0);
                const averageRating = totalRating / normalizedMovies.length;

                const genreCount = {};
                normalizedMovies.forEach(movie => {
                    // Handle array genes or string genre
                    const genres = Array.isArray(movie.genres) ? movie.genres : [movie.genre || movie.genres];
                    genres.forEach(g => {
                        if (g) genreCount[g] = (genreCount[g] || 0) + 1;
                    });
                });

                let topGenre = 'Not Set';
                if (Object.keys(genreCount).length > 0) {
                    topGenre = Object.keys(genreCount).reduce((a, b) =>
                        genreCount[a] > genreCount[b] ? a : b
                    );
                }

                const totalRuntime = normalizedMovies.reduce((sum, movie) => sum + (movie.runtime || 0), 0);

                setStats({
                    total: normalizedMovies.length,
                    averageRating: parseFloat(averageRating.toFixed(1)),
                    topGenre,
                    totalRuntime: Math.round(totalRuntime / 60)
                });
            } else {
                // If no movies at all
                setStats({
                    total: 0,
                    averageRating: 0,
                    topGenre: 'Not Set',
                    totalRuntime: 0
                });
            }
        } catch (error) {
            console.error('❌ Error in fetchMoviesAndStats:', error);
            // Fallback to sample data
            setMovies(sampleMovies);
            setStats({
                total: sampleMovies.length,
                averageRating: 9.3,
                topGenre: 'Drama',
                totalRuntime: Math.round((142 + 175 + 152 + 148) / 60) // 10 hours
            });
        } finally {
            setLoadingStats(false);
        }
    };

    const handleRefresh = () => {
        console.log('🔄 Refreshing data...');
        setRefreshTrigger(prev => prev + 1);
    };

    const handleLogout = () => {
        console.log('Logging out...');
        // Clear ALL authentication data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('isGuest');
        localStorage.removeItem('rememberedEmail');
        localStorage.removeItem('rememberMe');
        localStorage.removeItem('authTimestamp');

        navigate('/login');
    };

    return (
        <div className="home-page">
            {/* Navigation - Fixed layout */}
            <div className="full-width-nav">
                <div className="top-nav">
                    <div className="nav-left">
                        <Link to="/" className="logo">
                            <span className="logo-icon">🎬</span>
                            <span className="logo-text">MOVIEMASTER</span>
                        </Link>
                    </div>

                    <nav className="nav-links">
                        <Link to="/" className="active">Home</Link>
                        <Link to="/browse">Browse</Link>
                        <Link to="/add-movie">Add Movie</Link>
                    </nav>

                    <div className="nav-right">
                        {user && (
                            <div className="user-profile">
                                <span className="welcome-text">Welcome, {user}</span>
                                <button onClick={handleLogout} className="logout-btn">
                                    <span className="logout-icon">🚪</span>
                                    <span className="logout-text">Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Welcome to <span className="highlight">MovieMaster</span>
                    </h1>
                    <p className="hero-subtitle">
                        Your personal movie collection manager.
                        Track what you watch, rate your favorites, and build your ultimate movie library.
                    </p>
                    <div className="hero-actions">
                        <Link to="/add-movie" className="hero-btn primary">
                            ➕ Add New Movie
                        </Link>
                        <Link to="/browse" className="hero-btn secondary">
                            🔍 Browse Collection
                        </Link>
                        <button onClick={handleRefresh} className="hero-btn tertiary">
                            🔄 Refresh
                        </button>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="movie-icons">
                        <div className="icon-circle">🎬</div>
                        <div className="icon-circle">🍿</div>
                        <div className="icon-circle">🎥</div>
                        <div className="icon-circle">⭐</div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="stats-section">
                <h2 className="section-title">Your Collection at a Glance</h2>
                {loadingStats ? (
                    <div className="stats-loading">
                        <div className="spinner"></div>
                        <span>Loading your movie stats...</span>
                    </div>
                ) : (
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">🎬</div>
                            <div className="stat-content">
                                <h3 className="stat-number">{stats.total}</h3>
                                <p className="stat-label">Total Movies</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">⭐</div>
                            <div className="stat-content">
                                <h3 className="stat-number">{stats.averageRating}</h3>
                                <p className="stat-label">Avg Rating</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">🎭</div>
                            <div className="stat-content">
                                <h3 className="stat-number">{stats.topGenre}</h3>
                                <p className="stat-label">Top Genre</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">⏱️</div>
                            <div className="stat-content">
                                <h3 className="stat-number">{stats.totalRuntime}h</h3>
                                <p className="stat-label">Total Runtime</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h2 className="section-title">Quick Actions</h2>
                <div className="action-buttons">
                    <Link to="/add-movie" className="action-btn add">
                        <div className="action-icon">➕</div>
                        <div className="action-text">
                            <h4>Add Movie</h4>
                            <p>Add new movie to collection</p>
                        </div>
                    </Link>

                    <Link to="/browse" className="action-btn browse">
                        <div className="action-icon">🔍</div>
                        <div className="action-text">
                            <h4>Browse All</h4>
                            <p>View all your movies</p>
                        </div>
                    </Link>

                    <Link to="/add-movie?sample=true" className="action-btn sample">
                        <div className="action-icon">🎬</div>
                        <div className="action-text">
                            <h4>Add Sample</h4>
                            <p>Start with sample movies</p>
                        </div>
                    </Link>

                    <Link to="/genres" className="action-btn genres">
                        <div className="action-icon">🏷️</div>
                        <div className="action-text">
                            <h4>By Genre</h4>
                            <p>Filter by categories</p>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Movies Section - FIXED: Show sample movies if no API data */}
            <div className="movies-section">
                <div className="section-header">
                    <h2 className="section-title">Recent Movies</h2>
                    <div className="section-actions">
                        <Link to="/add-movie" className="action-link add">
                            ➕ Add Movie
                        </Link>
                        <Link to="/browse" className="action-link browse">
                            🔍 View All
                        </Link>
                    </div>
                </div>

                {/* ALWAYS show movies section - don't show "No movies" */}
                <div className="movies-preview">
                    {movies.length > 0 ? (
                        <>
                            {/* Render movies here */}
                            <div className="movies-grid">
                                {movies.slice(0, 30).map(movie => (
                                    <MovieCard
                                        key={movie._id || movie.id}
                                        movie={movie}
                                        onPlay={handlePlayClick}
                                        onEdit={handleEdit}
                                        onDelete={handleDelete}
                                    />
                                ))}
                            </div>

                            {movies.length > 4 && (
                                <div className="view-more-container">
                                    <Link to="/browse" className="view-more-btn">
                                        View All {movies.length} Movies →
                                    </Link>
                                </div>
                            )}
                        </>
                    ) : (
                        // This should rarely show now
                        <div className="no-movies">
                            <div className="no-movies-icon">🎥</div>
                            <h3>No movies yet</h3>
                            <p>Start building your collection by adding your first movie!</p>
                            <Link to="/add-movie" className="add-first-btn">
                                ➕ Add Your First Movie
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Features Section */}
            <div className="features-section">
                <h2 className="section-title">Why Choose MovieMaster?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">📁</div>
                        <h3>Organize</h3>
                        <p>Keep all your movies in one place with custom categories and tags.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">⭐</div>
                        <h3>Rate</h3>
                        <p>Personal rating system to remember how much you loved each film.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🔍</div>
                        <h3>Discover</h3>
                        <p>Advanced search and filter options to find exactly what you want.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📱</div>
                        <h3>Access Anywhere</h3>
                        <p>Your collection is available on all your devices, anywhere.</p>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="cta-section">
                <div className="cta-content">
                    <h2>Start Your Movie Journey Today</h2>
                    <p>Join thousands of movie lovers who manage their collections with MovieMaster.</p>
                    <div className="cta-actions">
                        <Link to="/add-movie" className="cta-btn primary">
                            🎬 Get Started Free
                        </Link>
                        <Link to="/browse" className="cta-btn secondary">
                            📚 View Sample
                        </Link>
                    </div>
                </div>
            </div>
            {/* Trailer Modal */}
            {showTrailer && (
                <div className="trailer-modal-overlay" onClick={closeTrailer}>
                    <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal-btn" onClick={closeTrailer}>✖</button>
                        <div className="video-responsive">
                            <iframe
                                src={currentTrailerUrl}
                                title="Movie Trailer"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomePage;
