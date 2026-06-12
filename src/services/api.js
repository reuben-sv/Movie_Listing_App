const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const fetchMovies = async (url) => {
	if (!API_KEY) {
		throw new Error("Missing TMDB API key");
	}

	const response = await fetch(url);

	if (!response.ok) {
		throw new Error("Movie request failed");
	}

	const data = await response.json();
	return data.results ?? [];
};

export const getPopularMovies = async () => {
	return fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
};

export const searchMovies = async (query) => {
	return fetchMovies(
		`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
	);
};
