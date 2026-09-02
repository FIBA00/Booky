export default function ProfilePage() {
  const { username } = useParams();
  const [tab, setTab] = useState("Overview");
  const tabs = ["Overview", "Reviews", "Books", "Activity", "Statistics"];
  return (
    <div className="enter">
      <section className="overflow-hidden rounded-2xl border border-ink/10 bg-white/65">
        <div className="h-32 bg-gradient-to-r from-ink via-library to-[#8db6a8]" />
        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <span className="-mt-11 flex h-22 w-22 items-center justify-center rounded-2xl border-4 border-paper bg-gold text-xl font-extrabold text-ink">
              AM
            </span>
            <SecondaryButton
              onClick={() =>
                toast.message("Follow action is ready for the users API.")
              }
            >
              Follow reader
            </SecondaryButton>
          </div>
          <h1 className="display mt-4 text-5xl">Aster M.</h1>
          <p className="mt-1 text-sm font-bold text-library">@{username}</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-ink/65">
            Building a reading life around clear ideas, quiet fiction, and the
            discussions that make a book keep working after the last page.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Essays", "Nature writing", "Literary fiction"].map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-moss px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.08em] text-library-dark"
              >
                {genre}
              </span>
            ))}
          </div>
          <div className="mt-7 flex gap-7 border-t border-ink/10 pt-5">
            {[
              ["Books read", "19"],
              ["Reviews", "—"],
              ["Followers", "128"],
              ["Following", "82"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="display text-2xl">{value}</p>
                <p className="text-[10px] font-extrabold uppercase tracking-[.12em] text-ink/45">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <nav className="mt-7 flex gap-6 overflow-x-auto border-b border-ink/10 text-sm font-extrabold">
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`whitespace-nowrap border-b-2 pb-3 ${tab === item ? "border-library text-library" : "border-transparent text-ink/45"}`}
          >
            {item}
          </button>
        ))}
      </nav>
      <section className="mt-7">
        {tab === "Overview" ? (
          <div className="grid gap-7 lg:grid-cols-[1.3fr_.7fr]">
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-6">
              <SectionMarker number="01">Reading statistics</SectionMarker>
              <TrendChart data={readingMonths} />
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-6">
              <SectionMarker number="02">Current stack</SectionMarker>
              <div className="space-y-3">
                {books.slice(0, 2).map((book) => (
                  <Link
                    key={book.id}
                    to={`/books/${book.id}`}
                    className="flex gap-3"
                  >
                    <img
                      className="h-16 w-11 rounded-md object-cover"
                      src={book.cover}
                      alt=""
                    />
                    <div>
                      <p className="font-extrabold">{book.title}</p>
                      <p className="mt-1 text-xs text-ink/55">{book.author}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <EmptyState
            title={`${tab} will appear here`}
            text="This profile tab is structured and ready for data from the connected Booky user service."
          />
        )}
      </section>
    </div>
  );
}
