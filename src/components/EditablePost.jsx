import { useState } from "react";

export default function EditablePost({
  post,
  onUpdate,
  onTogglePublish,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState(post.title);
  const [tempContent, setTempContent] = useState(post.content);

  const handleSave = () => {
    onUpdate(post.id, { title: tempTitle, content: tempContent });
    setIsEditing(false);
  };

  return (
    <li>
      {isEditing ? (
        <>
          <input
            value={tempTitle}
            onChange={(e) => setTempTitle(e.target.value)}
          />
          <textarea
            value={tempContent}
            onChange={(e) => setTempContent(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h2>Author: {post.author.name}</h2>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}

      <button onClick={() => onTogglePublish(post.id, post.published)}>
        {post.published ? "Unpublish" : "Publish"}
      </button>

      <button onClick={() => onDelete(post.id)}>Delete</button>

      {post.comments && post.comments.length > 0 && (
        <div className="comments">
          <h3>Comments:</h3>
          {post.comments.map((c) => (
            <>
              <p>
                {" "}
                <strong>Author:</strong> {c.author.name}
              </p>
              <p key={c.id}>{c.content}</p>
            </>
          ))}
        </div>
      )}
    </li>
  );
}
