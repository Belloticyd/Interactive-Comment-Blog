



import React, { useContext, useState } from "react";
import { CreateCommentContext } from "../context/CreateContext";
import CommentCard from "./CommentCard";

const Blog = () => {
  const { comments, addComment } = useContext(CreateCommentContext);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addComment(newComment, "juliusomo");
    setNewComment("");
  };

  return (
    <section className="container bg-gray-100 flex flex-col-reverse md:flex-row items-center justify-between mx-auto px-4 sm:px-6 lg:px-8">

      <div className="flex flex-col mx-auto w-full max-w-2xl px-2">
        {comments.map((comment) => (
          <CommentCard key={comment.id} comment={comment} />
        ))}

        {/* New Comment Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex items-center bg-white px-4 py-3 rounded-lg shadow-sm"
        >
          <input name="post"
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a new comment..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-1 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg px-3 py-1 hover:bg-blue-700"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Blog;
