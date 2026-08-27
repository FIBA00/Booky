import { BrowserRouter, Routes, Route } from "react-router-dom";

// components
import Navbar from "../components/navBar.jsx";
import Footer from "./components/footer.jsx";

// pages
import HomePage from "./pages/home.jsx";
import LoginPage from "./pages/login.jsx";

export default function App() {
	return (
		<BrowserRouter>
			<Navbar />
			<main>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/" element={<LoginPage />} />
				</Routes>
			</main>
			<Footer />
		</BrowserRouter>
	);
}
