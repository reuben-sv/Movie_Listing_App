import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {
	const [searchQuery, setSearchQuery] = useState("");
	const [movies, setMovies] = useState([]);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);
	const [heading, setHeading] = useState("Popular right now");

	useEffect(() => {
		const loadPopularMovies = async () => {
			try {
				setError(null);
				setLoading(true);
				const popularMovies = await getPopularMovies();
				setMovies(popularMovies);
				setHeading("Popular right now");
			} catch (err) {
				console.log(err);
				setError("We couldn't load the popular movies. Please try again.");
			} finally {
				setLoading(false);
			}
		};
		loadPopularMovies();
	}, []);

	const handleSearch = async (e) => {
		e.preventDefault();
		const trimmedQuery = searchQuery.trim();

		if (!trimmedQuery) return;

		try {
			setError(null);
			setLoading(true);
			const searchResults = await searchMovies(trimmedQuery);
			setMovies(searchResults);
			setHeading(`Results for "${trimmedQuery}"`);
		} catch (err) {
			console.log(err);
			setError("Search failed. Check your connection and try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<section className="home-page">
			<div className="hero">
				<div className="hero-copy">
					<p className="eyebrow">Movie Lister</p>
					<h1>Find your next watch without the noise.</h1>
					<p>
						Browse trending films, search by title, and keep the screen focused
						on the movies.
					</p>
				</div>

				<form onSubmit={handleSearch} className="search-form">
					<label htmlFor="movie-search" className="sr-only">
						Search for movies
					</label>
					<input
						id="movie-search"
						type="text"
						placeholder="Search for movies..."
						className="search-input"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
					/>
					<button className="search-button" type="submit">
						Search
					</button>
				</form>
			</div>

			<div className="section-heading">
				<div>
					<p className="eyebrow">Browse</p>
					<h2>{heading}</h2>
				</div>
				{movies.length > 0 && (
					<p className="movie-count">
						{movies.length} {movies.length === 1 ? "movie" : "movies"}
					</p>
				)}
			</div>

			{error && <div className="status-message error-message">{error}</div>}

			{loading ? (
				<div className="status-message">Loading movies...</div>
			) : movies.length > 0 ? (
				<div className="movies-grid">
					{movies.map((movie) => (
						<MovieCard movie={movie} key={movie.id} />
					))}
				</div>
			) : (
				<div className="status-message">
					No movies found. Try a different title.
				</div>
			)}
		</section>
	);
}

export default Home;
