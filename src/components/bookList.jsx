import { BookCard } from "./bookCard.jsx";
import { GetBooks } from "../api/books.api.js";

export function BookList(listKey = "book-list") {
	return /*html*/ `
	<div class="space-y-3">
		<div class="mx-auto flex max-w-8xl items-center justify-between px-0 text-sm text-gray-400">
			<span>Scroll to browse more books</span>
			<span data-book-list-count>0 books</span>
		</div>
		<div class="relative w-full overflow-x-auto overflow-y-hidden pb-8" data-book-list-shell data-book-list-key="${listKey}">
			<div class="relative h-76 min-w-full" data-book-list-track></div>
		</div>
	</div>
`;
}

export async function initBookList() {
	const shells = document.querySelectorAll("[data-book-list-shell]");
	if (!shells.length) {
		return;
	}

	const result = await GetBooks();
	const books =
		result.success && Array.isArray(result.books) ? result.books : null;

	shells.forEach((shell) => {
		const track = shell.querySelector("[data-book-list-track]");
		const countEl = shell.parentElement?.querySelector(
			"[data-book-list-count]",
		);
		if (!track) {
			return;
		}

		if (!result.success) {
			track.innerHTML = `<p class="text-red-400">${result.message || "Failed to load books"}</p>`;
			return;
		}

		if (!books || books.length === 0) {
			track.innerHTML = /*html*/ `
				<div class="flex h-76 items-center justify-center rounded-2xl border border-dashed border-gray-700 bg-gray-900/60 text-gray-400">
					No Books Come back later
				</div>`;
			return;
		}

		const itemWidth = 184;
		const itemGap = 16;
		const overscan = 2;
		let lastRange = { start: -1, end: -1 };
		let scheduled = null;

		if (countEl) {
			countEl.textContent = `${books.length} books`;
		}

		track.style.width = `${books.length * itemWidth + Math.max(books.length - 1, 0) * itemGap}px`;

		const renderWindow = () => {
			const viewportWidth = shell.clientWidth || 0;
			const scrollLeft = shell.scrollLeft || 0;
			const start = Math.max(
				0,
				Math.floor(scrollLeft / (itemWidth + itemGap)) - overscan,
			);
			const visibleCount =
				Math.ceil(viewportWidth / (itemWidth + itemGap)) + overscan * 2;
			const end = Math.min(books.length, start + visibleCount);

			if (start === lastRange.start && end === lastRange.end) {
				return;
			}

			lastRange = { start, end };
			track.innerHTML = books
				.slice(start, end)
				.map((book, index) => {
					const actualIndex = start + index;
					const left = actualIndex * (itemWidth + itemGap);
					return /*html*/ `
						<div class="absolute top-0" style="left:${left}px; width:${itemWidth}px">
							${RenderBook(book)}
						</div>
					`;
				})
				.join("");
		};

		const scheduleRender = () => {
			if (scheduled) {
				cancelAnimationFrame(scheduled);
			}
			scheduled = requestAnimationFrame(renderWindow);
		};

		renderWindow();
		shell.addEventListener("scroll", scheduleRender, { passive: true });
		window.addEventListener("resize", scheduleRender, { passive: true });
	});
}

function RenderBook(book) {
	return /*html*/ `<div class="h-full w-full">${BookCard(book)}</div>`;
}
