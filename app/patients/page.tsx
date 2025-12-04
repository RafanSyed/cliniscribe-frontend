"use client";

import { useState } from "react";
import LayoutShell from "@/components/layout-shell";

type Patient = {
  id: number;
  name: string;
  mrn: string;
  lastVisit: string;
  notes?: string;
};

type PatientForm = {
  name: string;
  mrn: string;
  lastVisit: string;
  notes: string;
};

const initialPatients: Patient[] = [
  { id: 1, name: "John Doe", mrn: "A12345", lastVisit: "2025-03-01", notes: "Follow-up for hypertension" },
  { id: 2, name: "Jane Smith", mrn: "B67890", lastVisit: "2025-02-20", notes: "Post-op wound check" },
  { id: 3, name: "Ahmed Ali", mrn: "C54321", lastVisit: "2025-01-15", notes: "Diabetes management" },
];

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingPatientId, setEditingPatientId] = useState<number | null>(null);
  const [form, setForm] = useState<PatientForm>({
    name: "",
    mrn: "",
    lastVisit: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  const openCreateModal = () => {
    setEditingPatientId(null);
    setForm({
      name: "",
      mrn: "",
      lastVisit: new Date().toISOString().slice(0, 10),
      notes: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (patient: Patient) => {
    setEditingPatientId(patient.id);
    setForm({
      name: patient.name,
      mrn: patient.mrn,
      lastVisit: patient.lastVisit,
      notes: patient.notes ?? "",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleFormChange = (
    field: keyof PatientForm,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.mrn.trim()) {
      // super basic validation
      return;
    }

    if (editingPatientId == null) {
      // create new patient
      const nextId =
        patients.length > 0
          ? Math.max(...patients.map((p) => p.id)) + 1
          : 1;

      const newPatient: Patient = {
        id: nextId,
        name: form.name.trim(),
        mrn: form.mrn.trim(),
        lastVisit: form.lastVisit,
        notes: form.notes.trim(),
      };

      setPatients((prev) => [...prev, newPatient]);
    } else {
      // update existing
      setPatients((prev) =>
        prev.map((p) =>
          p.id === editingPatientId
            ? {
                ...p,
                name: form.name.trim(),
                mrn: form.mrn.trim(),
                lastVisit: form.lastVisit,
                notes: form.notes.trim(),
              }
            : p
        )
      );
    }

    setIsModalOpen(false);
  };

  return (
    <LayoutShell
      title="Patients"
      subtitle="Simple mock patient list with create and edit in a modal."
    >
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-lg p-4 md:p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            For the prototype, patients are stored only in local state.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="text-xs md:text-sm px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 font-medium transition"
          >
            Create patient
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60">
          <table className="w-full text-sm">
            <thead className="bg-slate-900/80 text-slate-300 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">MRN</th>
                <th className="text-left px-4 py-2">Last visit</th>
                <th className="text-left px-4 py-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p, idx) => (
                <tr
                  key={p.id}
                  className={
                    idx % 2 === 0
                      ? "border-t border-slate-800/80"
                      : "border-t border-slate-800/80 bg-slate-900/40"
                  }
                >
                  <td className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(p)}
                      className="text-sky-300 hover:text-sky-200 underline-offset-2 hover:underline"
                    >
                      {p.name}
                    </button>
                  </td>
                  <td className="px-4 py-2 text-slate-300">{p.mrn}</td>
                  <td className="px-4 py-2 text-slate-400">{p.lastVisit}</td>
                  <td className="px-4 py-2 text-slate-400 max-w-xs truncate">
                    {p.notes}
                  </td>
                </tr>
              ))}

              {patients.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-4 text-center text-xs text-slate-500"
                  >
                    No patients yet. Click &quot;Create patient&quot; to add
                    one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-slate-500">
          In a full version, this would be backed by a database or EHR
          integration. For your independent study you can mention this is a
          mock front-end data layer.
        </p>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-100">
                {editingPatientId == null ? "Create patient" : "Edit patient"}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-100 text-xs"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="space-y-1">
                <label className="text-xs text-slate-300">Name</label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  value={form.name}
                  onChange={(e) => handleFormChange("name", e.target.value)}
                  placeholder="Jane Smith"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300">MRN</label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  value={form.mrn}
                  onChange={(e) => handleFormChange("mrn", e.target.value)}
                  placeholder="B67890"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300">Last visit</label>
                <input
                  type="date"
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  value={form.lastVisit}
                  onChange={(e) =>
                    handleFormChange("lastVisit", e.target.value)
                  }
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-300">
                  Notes (optional)
                </label>
                <textarea
                  className="w-full min-h-[80px] rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none"
                  value={form.notes}
                  onChange={(e) => handleFormChange("notes", e.target.value)}
                  placeholder="Brief context about this patient..."
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="px-3 py-2 text-xs rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-900 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 text-xs rounded-xl bg-sky-500 hover:bg-sky-400 font-medium transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </LayoutShell>
  );
}
