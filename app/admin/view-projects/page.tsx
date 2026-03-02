"use client";

import { useState, useEffect } from "react";
import { Loader2, Search, Filter } from "lucide-react";
import ReactMarkdown from "react-markdown";

type Project = {
  id: string;
  title: string;
  domain: string;
  summary: string;
  slug: string;
  content: string;
  createdAt: string;
};

const DOMAINS = [
  "Data Science",
  "Cybersecurity",
  "Cyber Security",
  "Stock Market",
  "Full Stack Development",
  "Web Development",
  "Machine Learning",
  "Artificial Intelligence",
  "Cloud Computing",
  "Other",
];

export default function AdminViewProjects() {
  const [selectedDomain, setSelectedDomain] = useState("Data Science");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProjects = async (domain: string) => {
    setLoading(true);
    setError("");
    setProjects([]);
    try {
      const res = await fetch(
        `/api/admin/projects?domain=${encodeURIComponent(domain)}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to fetch projects");

      setProjects(data.projects);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchProjects(selectedDomain);
  }, [selectedDomain]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Project Dashboard
            </h1>
            <p className="text-gray-500 mt-1">
              Manage and view all projects by domain
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
            <Filter className="w-5 h-5 text-gray-400 ml-2" />
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="border-none focus:ring-0 text-gray-700 font-medium bg-transparent cursor-pointer outline-none"
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </header>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-500 font-medium">
              Showing {projects.length} results for{" "}
              <span className="text-blue-600">"{selectedDomain}"</span>
            </div>

            {projects.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-16 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">
                  No projects found
                </h3>
                <p className="text-gray-500 mt-2">
                  Try selecting a different domain from the dropdown.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700 uppercase tracking-wide">
                              {project.domain}
                            </span>
                            <span className="text-xs text-gray-400 font-mono">
                              slug: {project.slug}
                            </span>
                          </div>
                          <h2 className="text-xl font-bold text-gray-900 mt-2">
                            {project.title}
                          </h2>
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(project.createdAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="prose prose-sm prose-slate max-w-none bg-gray-50 p-4 rounded-lg border border-gray-100 mb-4">
                        <p className="text-gray-600">{project.summary}</p>
                      </div>

                      <details className="group">
                        <summary className="flex items-center gap-2 text-sm font-medium text-blue-600 cursor-pointer hover:text-blue-800 select-none">
                          <span>View Full Content</span>
                          <span className="transition-transform group-open:rotate-180">
                            ▼
                          </span>
                        </summary>
                        <div className="mt-4 pt-4 border-t border-gray-100 prose prose-blue max-w-none">
                          <ReactMarkdown>{project.content}</ReactMarkdown>
                        </div>
                      </details>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
