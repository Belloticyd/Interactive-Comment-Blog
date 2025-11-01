




import React, { useContext, useState } from "react";
import Plus from "../assets/Data/data/images/icon-plus.svg";
import Minus from "../assets/Data/data/images/icon-minus.svg";
import Reply from "../assets/Data/data/images/icon-reply.svg";
import Edit from "../assets/Data/data/images/icon-edit.svg";
import Delete from "../assets/Data/data/images/icon-delete.svg";
import { CreateCommentContext } from '../context/CreateContext';

const Subcomment = ({ com }) => {
  const { replyComment, editComment, deleteComment } = useContext(CreateCommentContext );
  const [replyText, setReplyText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [editText, setEditText] = useState("");

  return (
    <div className="ml-10">
      {com.replies.map((rep) => (
        <div
          key={rep.id}
          className="flex flex-row bg-gray-100 px-5 py-2 mb-4 rounded-lg border-l-2 border-blue-200"
        >
          <div className="flex flex-col mr-3 bg-gray-200 rounded-xl w-10 h-24 justify-between items-center py-3">
            <img src={Plus} alt="" className="w-2 h-2 cursor-pointer" />
            <span>{rep.score}</span>
            <img src={Minus} alt="" className="w-2 h-2 cursor-pointer" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center space-x-3">
                <img
                  src={rep.user.image.png}
                  alt=""
                  className="w-7 h-7 rounded-full"
                />
                <p className="font-bold">{rep.user.username}</p>
                <p className="text-gray-400 text-sm">{rep.createdAt}</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setActiveReplyId(rep.id)}
                  className="text-blue-500 hover:text-blue-700 flex items-center"
                >
                  <img src={Reply} alt="" className="w-3 h-3 mr-1" />
                  Reply
                </button>
                <button
                  onClick={() => deleteComment(rep.id)}
                  className="text-red-500 hover:text-red-700 flex items-center"
                >
                  <img src={Delete} alt="" className="w-3 h-3 mr-1" />
                  Delete
                </button>
                <button
                  onClick={() => editComment(rep.id, prompt("Edit reply:"))}
                  className="text-green-500 hover:text-green-700 flex items-center"
                >
                  <img src={Edit} alt="" className="w-3 h-3 mr-1" />
                  Edit
                </button>
              </div>
            </div>
            <p>
              <span className="font-bold text-blue-600 mr-1">
                @{rep.replyingTo}
              </span>
              {rep.content}
            </p>

            {activeReplyId === rep.id && (
              <div className="flex items-center space-x-2 mt-3">
                <input name="postText"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply..."
                  className="flex-1 border px-2 py-1 rounded"
                />
                <button
                  onClick={() => {
                    replyComment(com.id, replyText);
                    setReplyText("");
                    setActiveReplyId(null);
                  }}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Send
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Subcomment;
