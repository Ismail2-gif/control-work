import { useState } from "react";
import { usePostStore } from "../store/postStore";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const createPost = usePostStore((s) => s.createPost);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createPost({ title, summary });
    navigate("/posts");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={(e) => setTitle(e.target.value)} placeholder="title" />
      <textarea onChange={(e) => setSummary(e.target.value)} placeholder="summary" />
      <button>Создать</button>
    </form>
  );
}