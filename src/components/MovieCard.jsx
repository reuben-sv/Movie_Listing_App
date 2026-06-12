function MovieCard({ movie }) {
	function onFavouriteClick() {
		alert("Added to favourites");
	}

	const releaseYear = movie.release_date
		? new Date(movie.release_date).getFullYear()
		: "TBA";
	const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "New";
	const posterUrl = movie.poster_path
		? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
		: null;

	return (
		<article className="movie-card">
			<div className="movie-poster">
				{posterUrl ? (
					<img src={posterUrl} alt={movie.title} />
				) : (
					<div className="poster-placeholder">
						<span>{movie.title}</span>
					</div>
				)}
				<span className="movie-rating">{rating}</span>
				<div className="movie-overlay">
					<button
						className="favourite-btn"
						onClick={onFavouriteClick}
						aria-label={`Add ${movie.title} to favourites`}
					>
						♡
					</button>
				</div>
			</div>
			<div className="movie-info">
				<h3>{movie.title}</h3>
				<p>{releaseYear}</p>
			</div>
		</article>
	);
}

export default MovieCard;
