import { Link } from "react-router-dom";
import { IconHome, IconPlugConnectedX, IconRefresh } from "@tabler/icons-react";

export default function ServiceNotAvailable({
  title = "Service Not Available",
  message = "We can't reach this service right now. Please try again in a few minutes.",
  homeHref = "/",
}) {
  return (
    <main className="flex items-center justify-center bg-slate-50 px-4 py-10">
      <section
        role="alert"
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10"
      >
        <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-slate-200/70 [animation-duration:2.5s]" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-slate-900 text-white">
            <IconPlugConnectedX size={36} stroke={1.6} />
          </span>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Error 503
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
          {message}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            <IconRefresh size={18} />
            Try again
          </button>

          <Link
            to={homeHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 focus-visible:ring-offset-2"
          >
            <IconHome size={18} />
            Go to home
          </Link>
        </div>
      </section>
    </main>
  );
}
