export function FooterBar() {
	return /*html*/ `
    <!-- <footer class="sticky bg-gray-800 text-white p-4 mt-8">
        <div class="max-w-6xl mx-auto text-center">
            &copy; 2024 My BookStore. All rights reserved.
        </div>
    </footer> -->
    <footer class="bg-gray-950 border-t border-gray-900 py-12">
			<div
				class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
				<div class="col-span-1 md:col-span-2 space-y-4">
					<div class="flex items-center gap-2">
						<div
							class="h-8 w-8 rounded-lg bg-brand flex items-center justify-center font-bold">
							M
						</div>
						<span
							class="font-bold text-xl uppercase tracking-tighter"
							>MovieCollection</span
						>
					</div>
					<p class="text-gray-500 max-w-sm">
						The best platform to organize, track, and discover your
						cinematic journey. All your favorites in one place.
					</p>
				</div>
				<div>
					<h5 class="font-bold mb-4">Quick Links</h5>
					<ul class="text-gray-500 space-y-2 text-sm">
						<li>
							<a href="#" class="hover:text-brand"
								>Browse Movies</a
							>
						</li>
						<li>
							<a href="#" class="hover:text-brand"
								>Top Trending</a
							>
						</li>
						<li>
							<a href="#" class="hover:text-brand"
								>User Playlists</a
							>
						</li>
					</ul>
				</div>
				<div>
					<!-- TODO: update this two if the user is logged in it should be support or profile -->
					<h5 class="font-bold mb-4">Account</h5>
					<ul class="text-gray-500 space-y-2 text-sm">
						<li>
							<a href="./login.html" class="hover:text-brand"
								>Login</a
							>
						</li>
						<li>
							<a href="./signup.html" class="hover:text-brand"
								>Create Account</a
							>
						</li>
					</ul>
				</div>
			</div>
			<div
				class="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-900 text-center text-gray-600 text-xs">
				&copy; 2026 MovieCollection Pro. All rights reserved.
			</div>
		</footer>
    `;
}
