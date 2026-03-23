import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePostsStore } from "../store/postsStore";

export default function Create() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const createPost = usePostsStore((state) => state.createPost);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!title || !summary) return;

    await createPost({ title, summary });
    navigate("/posts");
  };

  return (
    <div>
      <h2>Создать пост</h2>
      <input
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Описание"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
      />
      <button onClick={handleSubmit}>Создать</button>
    </div>
  );
}