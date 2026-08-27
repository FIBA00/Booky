import { NavLink } from "react-router-dom";

export default function Navbar() {
	return (
		<nav class="bg-book-bg text-white h-16 flex items-center shadow-lg border-b border-gray-800 sticky top-0 z-40">
			<div class="w-full px-4 flex justify-between items-center">
				<div class="flex items-center">
					<h1 class="font-bold text-xl tracking-wider text-book-accent ">
						BOOKSTORE
					</h1>
				</div>

				<div class="flex items-center gap-6 font-medium">
					<NavLink
						to="/"
						class="bg-book-accent px-4 py-2 rounded-lg hover:text-book-primary transition-all shadow-lg shadow-book-danger-500/20">
						Home
					</NavLink>
					<NavLink
						tp="/login"
						class="bg-book-accent px-4 py-2 rounded-lg hover:text-book-primary transition-all shadow-lg shadow-book-danger-500/20">
						Login
					</NavLink>
				</div>
			</div>
		</nav>
	);
}
