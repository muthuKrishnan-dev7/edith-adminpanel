import MediaSlot from "./MediaSlot";
import UseManageMedia from "../hooks/UseManageMedia";
import { IconBrandInstagram } from "@tabler/icons-react";

const ALLOWED_TYPES = ["video/mp4"];

export default function ManageReel() {
  const {
    slots,
    isEditing,
    loading,
    error,
    pickFile,
    startEdit,
    cancelEdit,
    submit,
  } = UseManageMedia("REEL", ALLOWED_TYPES, 10);

  return (
    <div className="mb-6 rounded-xl border bg-white p-5">
      <div className="w-full border flex flex-col p-2 pl-4 mb-4 rounded-xl bg-slate-900 text-white">
        <h2 className="text-lg font-semibold flex gap-1">
          <IconBrandInstagram stroke={2} />
          Reels
        </h2>
        <p className="text-sm text-gray-400">
          Up to 4 videos. MP4 only, max 10 MB each.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {slots.map((s) => (
          <MediaSlot
            key={s.slot}
            slot={s.slot}
            url={s.url}
            isNew={s.isNew}
            isVideo={true}
            isEditing={isEditing}
            accept={ALLOWED_TYPES.join(",")}
            onPick={pickFile}
          />
        ))}
      </div>

      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

      <div className="mt-4 flex justify-end gap-3">
        <button
          type="button"
          onClick={isEditing ? cancelEdit : startEdit}
          className="rounded border px-4 py-2 text-sm"
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={!isEditing || loading}
          className="rounded bg-black px-4 py-2 text-sm text-white disabled:opacity-40"
        >
          {loading ? "Uploading..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
