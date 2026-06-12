import "./App.css";
import Home from "./pages/Home";
import Favourites from "./pages/Favourites";
import NavBar from "./components/NavBar";
import { Route, Routes } from "react-router-dom";

function App() {
	return (
		<div className="app-shell">
			<NavBar />
			<main className="main-content">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/favourites" element={<Favourites />} />
				</Routes>
			</main>
		</div>
	);
}

export default App;
