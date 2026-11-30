"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { deleteWaitlistEntry, listWaitlist } from "@/backend/admin";
import { ghostCls } from "./ui";

type Entry = {
  id: number;
  name: string | null;
  contact: string;
  product_slug: string | null;
  created_at: string;
};

const csvCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

/** People who asked to hear when orders open. Download as CSV to message them on launch day. */
export function WaitlistPanel() {
  const [rows, setRows] = useState<Entry[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const r = await listWaitlist<Entry>();
    setError(
      r.error
        ? r.error.includes("waitlist")
          ? "Run supabase/11-waitlist.sql in the Supabase SQL Editor first."
          : r.error
        : "",
    );
    setRows(r.data);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch
    void load();
  }, [load]);

  function download() {
    if (!rows?.length) return;
    const lines = [
      ["Name", "Email or mobile", "Product", "Joined"].map(csvCell).join(","),
    ];
    for (const r of rows)
      lines.push(
        [
          r.name ?? "",
          r.contact,
          r.product_slug ?? "",
          new Date(r.created_at).toLocaleString("en-IN"),
        ]
          .map(csvCell)
          .join(","),
      );
    const url = URL.createObjectURL(
      new Blob([lines.join("\n")], { type: "text/csv" }),
    );
    const a = Object.assign(document.createElement("a"), {
      href: url,
      download: `waitlist-${new Date().toISOString().slice(0, 10)}.csv`,
    });
    a.click();
    URL.revokeObjectURL(url);
  }

  async function remove(id: number) {
    if (!window.confirm("Remove this person from the waitlist?")) return;
    const err = await deleteWaitlistEntry(id);
    if (err) return setError(err);
    void load();
  }

  if (error)
    return (
      <p role="alert" className="text-red-700">
        {error}
      </p>
    );
  if (!rows) return <p className="text-forest/70">Loading…</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-forest/80">
          <span className="font-display text-3xl text-emerald">
            {rows.length}
          </span>{" "}
          {rows.length === 1 ? "person is" : "people are"} waiting for launch.
        </p>
        <button
          type="button"
          onClick={download}
          disabled={!rows.length}
          className={ghostCls}
        >
          <Download className="size-4" aria-hidden /> Download CSV
        </button>
      </div>
      {rows.length === 0 ? (
        <p className="mt-6 text-forest/70">
          No sign-ups yet. The form shows on the home page, product page and
          cart while the shop is in Coming soon mode.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-forest/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-ivory text-forest/70">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email or mobile</th>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3">
                  <span className="sr-only">Remove</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-forest/10">
                  <td className="px-4 py-3">{r.name ?? "—"}</td>
                  <td className="px-4 py-3 font-mono">{r.contact}</td>
                  <td className="px-4 py-3">{r.product_slug ?? "—"}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(r.created_at).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => remove(r.id)}
                      aria-label={`Remove ${r.contact}`}
                      className="text-forest/60 hover:text-red-700"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
