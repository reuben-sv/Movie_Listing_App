import { NavLink } from "react-router-dom";

function NavBar() {
	return (
		<header className="navbar">
			<NavLink to="/" className="navbar-brand">
				<span className="brand-mark">M</span>
				Movie Lister
			</NavLink>
			<nav className="navbar-links" aria-label="Main navigation">
				<NavLink to="/" className="nav-link">
					Home
				</NavLink>
				<NavLink to="/favourites" className="nav-link">
					Favourites
				</NavLink>
			</nav>
		</header>
	);
}

export default NavBar;
