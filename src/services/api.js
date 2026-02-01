import axios from '../api/axios';

const movieAPI = {
    getAllMovies: async () => {
        const response = await axios.get('/movies');
        return response.data.data?.movies || response.data.movies || [];
    },
    deleteMovie: async (id) => {
        const response = await axios.delete(`/movies/${id}`);
        return response.data;
    },
    updateMovie: async (id, data) => {
        const response = await axios.put(`/movies/${id}`, data);
        return response.data.data?.movie || response.data.movie;
    },
    getMovie: async (id) => {
        const response = await axios.get(`/movies/${id}`);
        return response.data.data?.movie || response.data.movie;
    }
};

export default movieAPI;
export { movieAPI };
