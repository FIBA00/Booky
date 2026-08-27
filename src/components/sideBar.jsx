import { AuthStore } from "../state/authStore.js";

export function Sidebar(activeItem = "home") {
	const role = AuthStore.GetRole();
	const isAuthenticated = AuthStore.IsAuthenticated();
	const isAdmin = role === "admin";

	// svg icons to inject into the htmls
	const homeIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"> </path></svg>`;
	const clsbtnIcon = /*html*/ `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`;
	const expbkIcon = /*html*/ ` <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"></path></svg>`;
	const dshbIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`;
	const mngbooksIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>`;
	const lgnIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14"></path></svg>`;
	const profileIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>`;
	const favIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>`;
	const signupIcon = /*html*/ `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14"></path></svg>`;

	const sidebarHtml = /*html*/ `
	
    <aside id="sidebar-nav"
        class=" fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white border-r border-gray-800 flex flex-col z-50 transition-transform duration-300 -translate-x-full lg:translate-x-0 shadow-md">

        <!-- logo area -->
        <div class="h-16 p-4 border-b border-gray-800 flex items-center justify-between">
            <div class="flex items-center gap-3">

                <!-- replace this with real logo -->
                <div
                    class="flex h-10 w-10 items-center justify-center rounded-lg bg-book-accent font-bold text-white shadow-lg">
                    <a href="/">B</a>
                </div>
                <h1 class="text-xl font-bold tracking-tight">
                    <a href="/">BooKy</a>
                </h1>
            </div>
            <!-- close button -->
            <button id="closeSidebar" class="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800">${clsbtnIcon}</button>
        </div>

        <!-- Navigation Links -->
        <nav class="grow p-4 space-y-2 overflow-y-auto">
            <p class="px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-widest">Menu</p>
            <a href="/" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "home" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${homeIcon}Home</a>
            <a href="/" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "movies_list" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${expbkIcon}Explore Books</a>

			${
				isAdmin
					? /*html*/ `
			<p class="px-4 py-2 mt-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Admin Tools</p>
			<a href="/profile" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "admin" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${dshbIcon}Dashboard</a>
			<a href="/profile" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "profile" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${mngbooksIcon}Manage Books</a>
			<a href="/login" id="sidebarLogout" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "login" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${lgnIcon}Login / Signup</a>
			
			
			`
					: isAuthenticated
						? /*html*/ `
		<p class="px-4 py-2 mt-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Personal</p>
			<a href="/profile" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "profile" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${profileIcon}My Profile</a>
			<a href="/profile#favorites" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "favorites" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${favIcon}Favorites</a>
			
			`
						: /*html*/ `
			<p class="px-4 py-2 mt-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Account</p>
			<a href="/login" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeItem === "login" ? "bg-brand/10 text-brand font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-white"}">${signupIcon}Login / Signup</a>
			`
			}
            </nav>
    </aside>
    `;

	return sidebarHtml;
}

/**
 * Initializes sidebar events and state.
 * This should be called once after the sidebar is rendered in the DOM.
 */
export function initSidebar() {
	const sidebarNav = document.getElementById("sidebar-nav");
	const closeSidebar = document.getElementById("closeSidebar");

	if (!sidebarNav) return;

	// Standard layout: Push body content on desktop, overlay on mobile
	if (window.innerWidth >= 1024) {
		const isHidden = sidebarNav.classList.contains("lg:-translate-x-full");
		if (!isHidden) {
			document.body.classList.add("lg:pl-64");
		}
	}

	// dynamic toggel setup
	window.toggleSidebar = (e) => {
		if (e) e.stopPropagation();
		if (!sidebarNav) return;

		const isDesktop = window.innerWidth >= 1024;

		if (isDesktop) {
			const isHidden = sidebarNav.classList.toggle(
				"lg:-translate-x-full",
			);
			if (isHidden) {
				sidebarNav.classList.remove("lg:translate-x-0");
				document.body.classList.remove("lg:pl-64");
			} else {
				sidebarNav.classList.add("lg:translate-x-0");
				document.body.classList.add("lg:pl-64");
			}
		} else {
			sidebarNav.classList.toggle("-translate-x-full");
		}
	};

	if (closeSidebar) {
		closeSidebar.onclick = (e) => {
			e.preventDefault();
			window.toggleSidebar();
		};
	}

	document.addEventListener("click", (e) => {
		const sidebarToggle = e.target.closest(".sidebar-toggle-btn");
		const isInside = sidebarNav.contains(e.target);

		if (window.innerWidth < 1024 && !isInside && !sidebarToggle) {
			sidebarNav.classList.add("-translate-x-full");
		}
	});
}
