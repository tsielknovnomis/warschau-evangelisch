import type { ChurchEvent } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

/** Our own venue links to the directions page, any other place to a map search. */
function directionsHref(location: string): string {
  return location.startsWith(siteConfig.address.street)
    ? "/anfahrt"
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
}

export function EventCard({ event, highlight = false }: { event: ChurchEvent; highlight?: boolean }) {
  const cancelled = Boolean(event.cancelled);
  const hl = highlight && !cancelled;
  const box = `rounded-[4px] border ${
    hl
      ? "border-gold/50 bg-aubergine-deep text-bg"
      : cancelled
        ? "border-dashed border-line bg-surface/60"
        : "border-line bg-surface"
  }`;
  const row = "flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:gap-6";
  const hover = hl
    ? "transition-colors hover:border-gold"
    : "transition-all hover:border-gold/50 hover:shadow-md";

  // A cancelled service already says everything in its note — nothing to open.
  if (cancelled) {
    return <article className={`${box} ${row}`}>{summary()}</article>;
  }

  const ownVenue = event.location.startsWith(siteConfig.address.street);
  return (
    <article className={`${box} ${hover}`}>
      <details className="group">
        <summary
          className={`${row} cursor-pointer list-none rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold [&::-webkit-details-marker]:hidden`}
        >
          {summary()}
        </summary>
        <div
          className={`space-y-3 border-t px-5 pb-5 pt-4 text-sm leading-relaxed sm:ml-54 sm:border-t-0 sm:pt-0 ${
            hl ? "border-white/15 text-bg/85" : "border-line text-ink/85"
          }`}
        >
          {event.description && <p className="whitespace-pre-line">{event.description}</p>}
          {ownVenue && <p>{siteConfig.address.accessNote}</p>}
          <a
            href={directionsHref(event.location)}
            {...(ownVenue ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className={`inline-block font-semibold underline decoration-gold/60 underline-offset-4 ${
              hl ? "text-gold-soft hover:text-white" : "text-aubergine hover:text-gold-deep"
            }`}
          >
            {ownVenue ? "Anfahrt & Karte →" : "Auf der Karte ansehen →"}
          </a>
        </div>
      </details>
    </article>
  );

  function summary() {
    return (
      <>
      <div className={`sm:w-48 sm:shrink-0 sm:border-r sm:pr-6 ${hl ? "sm:border-white/15" : "sm:border-line"}`}>
        <p
          className={`font-display text-lg ${
            hl ? "text-white" : cancelled ? "text-muted line-through decoration-1" : "text-aubergine"
          }`}
        >
          {formatDate(event.startsAt)}
        </p>
        <p className={`text-sm ${hl ? "text-gold-soft" : "text-muted"} ${cancelled ? "line-through" : ""}`}>
          {formatTime(event.startsAt)}
        </p>
      </div>
      <div className="flex-1">
        {cancelled ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-red-800">
                Entfällt
              </span>
              <h3 className="font-display text-xl text-muted line-through decoration-1">{event.title}</h3>
            </div>
            <p className="mt-1.5 text-sm text-ink/80">
              {event.cancelNote || "Dieser Gottesdienst entfällt."}
            </p>
          </>
        ) : (
          <>
            <h3 className={`font-display text-xl ${hl ? "text-white" : "text-aubergine"}`}>
              {event.title}
            </h3>
            <p className={`mt-1 text-sm ${hl ? "text-bg/70" : "text-muted"}`}>{event.location}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {event.isSpecial && (
                <span className={`rounded-full px-2.5 py-0.5 text-xs ${hl ? "bg-gold/20 text-gold-soft" : "bg-gold-tint text-gold-deep"}`}>
                  besonderer Gottesdienst
                </span>
              )}
            </div>
            {/* Visible hint that the card opens (same wording style as the news cards) */}
            <p className={`mt-3 font-body text-sm font-semibold ${hl ? "text-gold-soft" : "text-aubergine"}`}>
              <span className="group-open:hidden">Mehr Infos ↓</span>
              <span className="hidden group-open:inline">Weniger anzeigen ↑</span>
            </p>
          </>
        )}
      </div>
      </>
    );
  }
}
