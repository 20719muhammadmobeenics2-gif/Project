import React, { useState } from "react";

export default function PostForm({
  initial = {},
  onSubmit,
  submitLabel = "Post",
}) {
  const [title, setTitle] = useState(initial.title || "");
  const [content, setContent] = useState(initial.content || "");
  const [tags, setTags] = useState(initial.tags ? initial.tags.join(", ") : "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ title, content, tags: tags.split(",").map((t) => t.trim()) });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-4 rounded shadow border border-gray-200"
    >
      <div>
        <label className="block font-semibold mb-1">Title</label>
        <input
          className="w-full border px-3 py-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">Content</label>
        <textarea
          className="w-full border px-3 py-2 rounded"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          required
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">
          Tags (comma separated)
        </label>
        <input
          className="w-full border px-3 py-2 rounded"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}
