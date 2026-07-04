"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const LANGUAGES = ["German", "French", "Spanish", "Japanese", "Italian", "Portuguese", "Russian", "Chinese", "Korean", "Arabic"];
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export default function NewCoursePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("German");
  const [level, setLevel] = useState("A1");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(49.99);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/instructor/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, language, level, description, price, status: "DRAFT" }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Failed to create course.");
      setLoading(false);
      return;
    }

    router.push(`/dashboard/teach/courses/${data.course.id}/edit`);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Create New Course</h1>

      {error && (
        <div className="bg-red-600/20 border border-red-600 text-red-400 rounded p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Course Title"
          placeholder="e.g. German A1 Complete: From Zero to Conversational"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 bg-navy-800 border border-slate-600 rounded text-white focus:outline-none focus:border-white"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-4 py-3 bg-navy-800 border border-slate-600 rounded text-white focus:outline-none focus:border-white"
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-navy-800 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-white resize-none"
            placeholder="Describe what students will learn..."
          />
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-1">Price (USD)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
            min={0}
            step={0.01}
            className="w-full px-4 py-3 bg-navy-800 border border-slate-600 rounded text-white focus:outline-none focus:border-white"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? "Creating..." : "Create Course →"}
          </Button>
          <Button type="button" variant="ghost" size="lg" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
