export function BookCard(book) {
	// Uncomment the database image fields when we switch back to live posters.
	// const posterUrl = book.poster_image || book.posterimage || "https://via.placeholder.com/300x450?text=No+Posters";
	const posterUrl = `https://picsum.photos/seed/${encodeURIComponent(
		book._id || book.title || "book",
	)}/600/800`;
	const detailsHref = book._id ? `./book_details?id=${book._id}` : "#";
	const ratingLabel = book.rating ? Number(book.rating).toFixed(1) : "N/A";
	const priceLabel =
		typeof book.price === "number"
			? `$${book.price.toFixed(2)}`
			: "Price TBA";
	const yearLabel =
		book.release_year || book.publishdate?.slice(0, 4) || "2024";
	const authorLabel = book.author || "Unknown author";
	const categoryLabel =
		book.category?.name ||
		(typeof book.category === "string" &&
		!/^[a-f\d]{24}$/i.test(book.category)
			? book.category
			: "General");

	return /*html*/ `
        <article class="group relative h-full overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-book-accent/50 hover:shadow-2xl hover:shadow-black/60">
            <a href="${detailsHref}" class="block">
            <div class="relative aspect-3/3 overflow-hidden bg-gray-900">
                    <img
                        src="${posterUrl}"
                        alt="${book.title}"
                        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div class="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-black/70 to-transparent"></div>
                    <div class="absolute left-2.5 top-2.5 flex gap-1.5">
                        <div class="rounded-full bg-book-accent px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-black shadow-lg shadow-black/30">
                            ${ratingLabel}
                        </div>
                        <div class="rounded-full bg-black/65 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white shadow-lg shadow-black/30 backdrop-blur-sm">
                            ${priceLabel}
                        </div>
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div class="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/55 p-2 backdrop-blur-sm">
                            <div>
                                <p class="text-[11px] font-semibold text-white">${book.title}</p>
                                <p class="text-[10px] text-gray-300">${authorLabel}</p>
                            </div>
                            <span class="rounded-full border border-white/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-widest text-gray-200">
                                View
                            </span>
                        </div>
                    </div>
                </div>
                <div class="space-y-1 p-2.5">
                    <div class="flex items-start justify-between gap-3">
                        <div class="min-w-0">
                            <h4 class="truncate text-[11px] font-semibold text-white">${book.title}</h4>
                            <p class="truncate text-[10px] text-gray-400">${authorLabel}</p>
                        </div>
                        <span class="shrink-0 rounded-full border border-gray-700 bg-gray-900 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-gray-300">
                            ${categoryLabel}
                        </span>
                    </div>
                    <div class="flex items-center justify-between text-[10px] text-gray-500">
                        <span>${yearLabel}</span>
                        <span class="rounded-full bg-gray-800 px-1.5 py-0.5 font-semibold text-gray-300">HD</span>
                    </div>
                </div>
            </a>
        </article>
    `;
}
