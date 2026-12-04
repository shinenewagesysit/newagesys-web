import { ICONS, type IconName } from "./icon-data";

export default function Icon({
  name,
  className = "size-5",
  title,
}: {
  name: IconName;
  className?: string;
  title?: string;
}) {
  const ic = ICONS[name];
  return (
    <svg
      viewBox={`0 0 ${ic.w} ${ic.h}`}
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      fill="none"
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${title}</title>` : "") + ic.body }}
    />
  );
}
