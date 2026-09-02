import Brand from "../components/brand.jsx";
import EmptyState from "../components/emptyState.jsx";

export default function NotFound ()
{
    return (
      <div className="min-h-screen bg-paper p-8">
        <Brand />
        <main className="mx-auto flex max-w-lg items-center pt-28">
          <EmptyState
            title="This page is not on the shelf"
            text="The route may have moved, or it may need to be created in the connected Booky service."
            action={
              <a
                className="rounded-xl bg-library px-4 py-3 text-sm font-extrabold text-white"
                href="/dashboard"
              >
                Return to your desk
              </a>
            }
          />
        </main>
      </div>
    );
  }
  