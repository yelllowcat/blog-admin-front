import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NewPost() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("idle");
  const token = localStorage.getItem("token");

  function handleTitle(e) {
    setTitle(e.target.value);
  }
  function handleContent(e) {
    setContent(e.target.value);
  }

  const handleSubmit = async (event) => {
    console.log("dkadkmakd");
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });
      console.log({ title, content });
      const result = await response.json();
      console.log("Success:", result);
      setStatus("success");
      setTitle("");
      setContent("");
      navigate("/homepage");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };
  return (
    <>
      <h1>Create New Post</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">title</label>
        <input
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={handleTitle}
          disabled={status === "loading"}
        />
        <label htmlFor="content"></label>
        <input
          type="text"
          name="content"
          value={content}
          onChange={handleContent}
          disabled={status === "loading"}
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Saving..." : "Submit"}
        </button>
      </form>
    </>
  );
}
