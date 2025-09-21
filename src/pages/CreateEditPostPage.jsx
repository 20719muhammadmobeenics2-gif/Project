import React from "react";
import PostForm from "../components/PostForm";

export default function CreateEditPostPage() {
  const handleSubmit = (data) => {
    alert("Post submitted!\n" + JSON.stringify(data, null, 2));
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Create / Edit Post</h1>
      <PostForm onSubmit={handleSubmit} submitLabel="Save Post" />
    </div>
  );
}
