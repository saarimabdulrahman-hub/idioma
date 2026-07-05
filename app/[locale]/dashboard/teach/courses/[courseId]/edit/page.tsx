"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface Section {
  id?: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

interface Lesson {
  id?: string;
  title: string;
  content: string;
  videoUrl: string;
  order: number;
  vocab: { word: string; translation: string }[];
  exercises: { prompt: string; answerKey: string }[];
}

export default function EditCoursePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState("DRAFT");
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/instructor/courses/${courseId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.course) {
          const c = data.course;
          setTitle(c.title);
          setLanguage(c.language);
          setLevel(c.level);
          setDescription(c.description);
          setPrice(c.price / 100);
          setStatus(c.status);
          setSections(c.sections || []);
        }
      })
      .finally(() => setLoading(false));
  }, [courseId]);

  const addSection = () => {
    setSections([
      ...sections,
      { title: "", order: sections.length, lessons: [] },
    ]);
  };

  const addLesson = (sectionIndex: number) => {
    const updated = [...sections];
    updated[sectionIndex].lessons.push({
      title: "",
      content: "",
      videoUrl: "",
      order: updated[sectionIndex].lessons.length,
      vocab: [],
      exercises: [],
    });
    setSections(updated);
  };

  const handleSave = async () => {
    setSaving(true);
    await fetch(`/api/instructor/courses/${courseId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title, language, level, description,
        price: Math.round(price * 100), status,
        sections: sections.map((s: any) => ({
          title: s.title,
          lessons: s.lessons.map((l: any) => ({
            title: l.title, content: l.content, videoUrl: l.videoUrl,
            vocab: l.vocab || [], exercises: l.exercises || [],
          })),
        })),
      }),
    });
    setSaving(false);
  };

  const handlePublish = async () => {
    setSaving(true);
    await fetch(`/api/instructor/courses/${courseId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "PUBLISHED" }),
    });
    setStatus("PUBLISHED");
    setSaving(false);
  };

  if (loading) return <div className="text-slate-400">Loading...</div>;

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <button onClick={() => router.back()} className="text-sm text-slate-400 hover:text-white mb-1">
            ← Back
          </button>
          <h1 className="text-3xl font-bold">Edit Course</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Draft"}
          </Button>
          {status !== "PUBLISHED" && (
            <Button onClick={handlePublish} disabled={saving}>
              Publish
            </Button>
          )}
        </div>
      </div>

      {/* Basic details */}
      <div className="bg-navy-900 border border-navy-800 rounded-lg p-6 mb-6 space-y-4">
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="flex gap-4">
          <Input label="Language" value={language} onChange={(e) => setLanguage(e.target.value)} />
          <Input label="Level" value={level} onChange={(e) => setLevel(e.target.value)} />
          <Input label="Price (USD)" type="number" value={price} onChange={(e) => setPrice(parseFloat(e.target.value) || 0)} />
        </div>
        <p className="text-sm text-slate-400">
          Status: <span className={status === "PUBLISHED" ? "text-green-400" : "text-yellow-400"}>{status}</span>
        </p>
      </div>

      {/* Sections & Lessons (simplified — full builder would be more elaborate) */}
      <div className="bg-navy-900 border border-navy-800 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Sections & Lessons</h2>
          <Button variant="ghost" size="sm" onClick={addSection}>+ Add Section</Button>
        </div>

        {sections.map((section, si) => (
          <div key={si} className="border border-navy-800 rounded-lg p-4 mb-3">
            <Input
              placeholder="Section title"
              value={section.title}
              onChange={(e) => {
                const updated = [...sections];
                updated[si].title = e.target.value;
                setSections(updated);
              }}
              className="mb-3"
            />
            {section.lessons.map((lesson, li) => (
              <div key={li} className="ml-4 border-l border-navy-700 pl-4 mb-2">
                <Input
                  placeholder="Lesson title"
                  value={lesson.title}
                  onChange={(e) => {
                    const updated = [...sections];
                    updated[si].lessons[li].title = e.target.value;
                    setSections(updated);
                  }}
                  className="mb-1 text-sm"
                />
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={() => addLesson(si)} className="ml-4 text-xs">
              + Add Lesson
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
