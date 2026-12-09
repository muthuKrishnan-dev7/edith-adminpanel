import { useRef } from "react";
import { IconCamera } from "@tabler/icons-react";

export default function MediaSlot({
  slot,
  url,
  isNew,
  isVideo,
  isEditing,
  accept,
  onPick,
}) {
  const inputRef = useRef(null);

  function handleChange(e) {
    const file = e.target.files[0];
    if (file) onPick(slot, file);
    e.target.value = ""; // same file thirumba select panna mudiyum
  }

  return (
    <div className="group relative aspect-video overflow-hidden rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center">
      {/* Preview */}
      {url && !isVideo && (
        <img src={url} alt="" className="h-full w-full object-cover" />
      )}
      {url && isVideo && (
        <video
          src={url}
          muted
          controls={!isEditing}
          className="h-full w-full object-cover"
        />
      )}
      {!url && (
        <span className="text-sm text-gray-700 flex flex-col gap-1 justify-center items-center">
          Slot {slot}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm">
            <IconCamera size={20} stroke={1.6} />
          </div>
        </span>
      )}

      {/* Slot number & not-submitted label */}
      <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
        Slot {slot}
      </span>
      {isNew && (
        <span className="absolute right-2 top-2 rounded bg-yellow-400 px-2 py-0.5 text-xs">
          Not submitted
        </span>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={handleChange}
      />

      {/* Edit mode-la mattum: empty slot-ku Select, filled slot-ku hover pannina Replace (center) */}
      {isEditing && (
        <div
          className={
            "absolute inset-0 flex items-center justify-center " +
            (url ? "bg-black/40 opacity-0 group-hover:opacity-100" : "")
          }
        >
          <button
            type="button"
            onClick={() => inputRef.current.click()}
            className="rounded bg-white px-4 py-1.5 text-sm font-medium shadow"
          >
            {url ? "Replace" : "Select"}
          </button>
        </div>
      )}
    </div>
  );
}
