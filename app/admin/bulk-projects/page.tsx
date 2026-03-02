"use client";

import { useState } from "react";

export default function BulkImportPage() {
  const [jsonInput, setJsonInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "info";
    msg: string;
  } | null>(null);

  const handleImport = async () => {
    setLoading(true);
    setStatus({ type: "info", msg: "Validating JSON..." });

    try {
      let parsedData;
      try {
        parsedData = JSON.parse(jsonInput);
      } catch (e) {
        throw new Error("Invalid JSON format. Please check your syntax.");
      }

      if (!Array.isArray(parsedData)) {
        throw new Error("Data must be an array [...]");
      }

      setStatus({
        type: "info",
        msg: `Sending ${parsedData.length} projects to database...`,
      });

      const res = await fetch("/api/admin/bulk-projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Import failed.");
      }

      setStatus({
        type: "success",
        msg: `Success! Processed ${data.count} projects. (Created/Updated)`,
      });
      setJsonInput("");
    } catch (error: any) {
      setStatus({ type: "error", msg: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-800">
          Bulk Import Projects
        </h1>
        <p className="text-gray-500 mb-6 text-sm">
          Paste the JSON array generated from the PDFs below. Existing projects
          with the same "slug" will be updated.
        </p>

        {}
        {status && (
          <div
            className={`mb-4 p-4 rounded-md text-sm font-medium ${
              status.type === "success"
                ? "bg-green-100 text-green-700"
                : status.type === "error"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {status.msg}
          </div>
        )}

        {}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            JSON Data Array
          </label>
          <textarea
            className="w-full h-96 p-4 font-mono text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-gray-900 text-green-400"
            placeholder='[ { "title": "Example", ... }, { ... } ]'
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
          />
        </div>

        {}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => setJsonInput("")}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            disabled={loading}
          >
            Clear
          </button>
          <button
            onClick={handleImport}
            disabled={loading || !jsonInput.trim()}
            className={`px-6 py-2 text-white font-semibold rounded-lg transition-all ${
              loading || !jsonInput.trim()
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-md"
            }`}
          >
            {loading ? "Importing..." : "Run Import"}
          </button>
        </div>
      </div>
    </div>
  );
}
