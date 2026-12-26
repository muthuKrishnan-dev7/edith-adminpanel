import { useEffect, useRef, useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";

export default function StatusDropdown({
  badge,
  options = [],
  onSelect,
  align = "left",
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onOutside = (e) =>
      ref.current && !ref.current.contains(e.target) && setOpen(false);

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, [open]);

  // No next options: show the plain badge without an arrow
  if (!options.length) return badge;

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white py-0.5 pl-0.5 pr-1.5 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
      >
        {badge}
        <IconChevronDown
          size={14}
          stroke={2.2}
          className={`text-slate-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="menu"
          className={`absolute top-full z-30 mt-1.5 min-w-[11rem] rounded-xl border border-slate-200 bg-white p-1 shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map(({ value, label, icon: Icon }) => (
            <li key={value} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onSelect(value);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
              >
                {Icon && <Icon size={16} className="text-slate-500" />}
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}