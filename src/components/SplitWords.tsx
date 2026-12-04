import { Fragment, type ElementType } from "react";

/**
 * Accessible word split for staggered headings.
 * Screen readers get one unsplit string; the per-word spans are decorative.
 * Without JS the words simply render in place.
 * Use "\n" in `text` for a forced line break.
 */
export default function SplitWords({
  text,
  as: Tag = "h2",
  className = "",
  highlight = [],
  highlightClassName = "text-accent",
  id,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  highlight?: string[];
  highlightClassName?: string;
  id?: string;
}) {
  const lines = text.split("\n");
  return (
    <Tag className={className} data-split id={id}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => {
          const words = line.split(" ");
          return (
            <Fragment key={li}>
              {words.map((w, wi) => (
                <Fragment key={wi}>
                  <span className="split-line">
                    <span className={`split-word ${highlight.includes(w) ? highlightClassName : ""}`}>{w}</span>
                  </span>
                  {wi < words.length - 1 ? " " : null}
                </Fragment>
              ))}
              {li < lines.length - 1 ? <br /> : null}
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
