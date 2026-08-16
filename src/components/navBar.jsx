import { AuthStore } from "../state/authStore.js";

export function Navbar() {
	const isAuthenticated = AuthStore.IsAuthenticated();
	const isAdmin = AuthStore.IsAdmin();
	let authLabel = "";
	let authHref = "";
	const uploadBtn = /*html*/ `<button id = "uploadButton" class="bg-book-accent px-4 py-2 rounded-lg hover:text-book-primary transition-all shadow-lg shadow-book-danger-500/20" > Upload Book </button >`;

	// logic to change the link direction and text
	if (isAuthenticated && !isAdmin) {
		authHref = isAuthenticated ? "/profile" : "/login";
		authLabel = isAuthenticated ? "My Profile" : "Login";
	} else if (isAuthenticated && isAdmin) {
		authHref = isAuthenticated ? "/admin" : "/login";
		authLabel = isAuthenticated ? "Admin" : "Login";
	}

	const tglbtnicon = /*html*/ `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>`;

	// container
	const navbarElement = /*html*/ `
    <nav class="bg-book-bg text-white h-16 flex items-center shadow-lg border-b border-gray-800 sticky top-0 z-40">
        <div class="w-full px-4 flex justify-between items-center">
            <div class="flex items-center">
                <!-- Toggle button: Hidden on desktop if sidebar is persistent -->
                <button onclick="window.toggleSidebar(event)" class="sidebar-toggle-btn p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors mr-3 lg:hidden">${tglbtnicon}</button>
                <h1 class="font-bold text-xl tracking-wider text-book-accent ">BOOKSTORE</h1>
            </div>

            <div class="flex items-center gap-6 font-medium">
                <a href="/" class="bg-book-accent px-4 py-2 rounded-lg hover:text-book-primary transition-all shadow-lg shadow-book-danger-500/20">Home</a>
                <a href="${authHref}"  class="bg-book-accent px-4 py-2 rounded-lg hover:text-book-primary transition-all shadow-lg shadow-book-danger-500/20">${authLabel}</a>
				${isAuthenticated ? uploadBtn : ""}
			</div>
        </div>
    </nav >
    `;
	return navbarElement;
}
