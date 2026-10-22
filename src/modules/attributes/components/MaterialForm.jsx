import { IconX, IconTrash } from "@tabler/icons-react";
import useMaterialForm from "../hooks/useMaterialForm";

export default function MaterialForm() {
  const {
    isLoading,
    formData,
    material,
    handleChange,
    handleSubmit,
    handleDelete,
  } = useMaterialForm();

  const dummyMaterials = [
    { id: 1, name: "COTTON" },
    { id: 2, name: "LINEN" },
    { id: 3, name: "POLYESTER" },
  ];

  return (
    <>
      {/* Header */}
      <div className="mb-6 px-3 text-slate-900 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold sm:text-xl">Add Material</h1>

          <p className="mt-1 text-xs sm:text-sm">
            Add a new material for your products
          </p>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close add color"
        >
          <IconX size={18} stroke={1.8} />
        </button>
      </div>
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {/* Form Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Add a New Material :
            </h1>
          </div>
        </div>

        {/* Material Name */}
        <div className="mb-6">
          <label
            htmlFor="materialName"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Material Name
          </label>

          <input
            id="materialName"
            name="materialName"
            type="text"
            value={formData.materialName}
            onChange={handleChange}
            placeholder="Enter the Material Name"
            className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="h-11 w-full rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-slate-800 active:scale-[0.99]"
        >
          {isLoading ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounder full border-2 border-white/30 border-t-white"
              />
              Adding...
            </>
          ) : (
            "Add Material"
          )}
        </button>
      </form>

      {/* Collection Lists */}

      <div
        onSubmit={handleSubmit}
        className="w-full rounded-2xl mt-6 border border-slate-200 bg-white p-6 shadow-sm"
      >
        {/* Form Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Materials list already you have in your collection :
            </h1>
          </div>
        </div>
        {/* Material Lists */}
        <div className="w-full rounded-2xl mt-6 border border-slate-200 bg-white p-6 shadow-sm">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between gap-4">
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Materials already you have in your collection :
            </h1>
          </div>

          {/* Collection map list */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Delete</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {material.map((material) => (
                  <tr
                    key={material.materialId}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-500">
                      {material.materialId}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {material.materialName}
                    </td>
                    <td
                      onClick={() => {
                        handleDelete(material.materialId);
                      }}
                    >
                      <IconTrash size={18} stroke={2} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
