




import React, { useContext, useState } from "react";
import Plus from "../assets/Data/data/images/icon-plus.svg";
import Minus from "../assets/Data/data/images/icon-minus.svg";
import Reply from "../assets/Data/data/images/icon-reply.svg";
import Edit from "../assets/Data/data/images/icon-edit.svg";
import Delete from "../assets/Data/data/images/icon-delete.svg";
import { CreateCommentContext } from '../context/CreateContext';
import {ModalBox} from "./ModalBox";

const Subcomment = ({ com }) => {
  const { replyComment, editComment, deleteComment } = useContext(CreateCommentContext );
  const [replyText, setReplyText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [editText, setEditText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="container flex flex-col mb-4 bg-gray-50 rounded-xl shadow-sm mx-auto px-2 py-2 sm:px-6 lg:px-8 ml-2">
      {com.replies.map((rep) => (
        <div
          key={rep.id}
          className="max-w-7xl mx-auto flex flex-col md:flex-row lg:flex-row px-2 py-2 mb-4 rounded-lg border-l-2 border-blue-200"
        >
          <div className="hidden md:flex lg:flex flex-col mr-3 bg-gray-200 rounded-xl w-10 h-24 justify-between items-center py-3">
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
              <div className="hidden md:flex lg:flex space-x-3">
                <button
                  onClick={() => setActiveReplyId(rep.id)}
                  className="text-blue-500 hover:text-blue-700 flex items-center cursor-pointer"
                >
                  <img src={Reply} alt="" className="w-3 h-3 mr-1" />
                  Reply
                </button>
                <button
                  onClick={() =>setIsModalOpen(true)}
                  className="text-red-500 hover:text-red-700 flex items-center cursor-pointer"
                >
                  <img src={Delete} alt="" className="w-3 h-3 mr-1" />
                  Delete
                </button>
                {/* Start of the ModalBox */}
                <ModalBox 
                  isOpen={isModalOpen} 
                  onClose={() =>setIsModalOpen(false)}
                  className="p-8 text-left rounded-lg"
                >
                  <h2 className="text-2xl font-semibold mb-4 text-left">Delete comment</h2>
                  <p className="text-gray-600 mb-4">Are you sure you want to delete this comment? this will remove the comment and it cannot be undone. </p>
                  <div className="flex gap-4 mb-4">
                    <button 
                      onClick={() =>setIsModalOpen(false)}
                      className="bg-gray-400 text-white rounded-lg px-3 py-1 hover:bg-gray-700 cursor-pointer"
                    >
                      NO, CANCEL
                    </button>
                    <button 
                      className="bg-red-500 text-white rounded-lg px-3 py-1 hover:bg-red-700 flex items-center cursor-pointer" 
                      onClick={() =>   deleteComment(rep.id)}
                    >
                      YES, DELETE

                    </button>
                  </div>
                </ModalBox>
                {/* End of the ModalBox */}
                <button
                  onClick={() => editComment(rep.id, prompt("Edit reply:"))}
                  className="text-green-500 hover:text-green-700 flex items-center cursor-pointer"
                >
                  <img src={Edit} alt="" className="w-3 h-3 mr-1" />
                  Edit
                </button>
              </div>
            </div>
            <p className="text-gray-700 mb-3 text-lg md:text-xl  max-w-xl gap-2">
              <span className="text-gray-700 mb-3 text-lg md:text-xl  max-w-xl">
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
                  className="bg-blue-600 text-black px-3 py-1 rounded cursor-pointer"
                >
                  Send
                </button>
              </div>
            )}
          </div>
           {/* START OF SMALL SCREEN DIV */}
          <div className="flex flex-row justify-between md:hidden lg:hidden">
            <div className="flex flex-row  md:flex-col lg:flex-col mr-3 bg-gray-200 rounded-xl w-24 h-10 justify-between items-center py-3 px-3 ">
              <img src={Plus} alt="" className="w-2 h-2 cursor-pointer" />
              <span>{rep.score}</span>
              <img src={Minus} alt="" className="w-2 h-2 cursor-pointer" />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setActiveReplyId(rep.id)}
                className="text-blue-500 hover:text-blue-700 flex items-center cursor-pointer"
              >
                <img src={Reply} alt="" className="w-3 h-3 mr-1" />
                Reply
              </button>
              <button
                onClick={() => deleteComment(rep.id)}
                className="text-red-500 hover:text-red-700 flex items-center cursor-pointer"
              >
                <img src={Delete} alt="" className="w-3 h-3 mr-1" />
                Delete
              </button>
              <button
                onClick={() => editComment(rep.id, prompt("Edit reply:"))}
                className="text-green-500 hover:text-green-700 flex items-center cursor-pointer"
              >
                <img src={Edit} alt="" className="w-3 h-3 mr-1" />
                Edit
              </button>
              </div>
          </div>
          {/* END OF SMALL SCREEN DIV */}
        </div>
      ))}
    </div>
  );
};

export default Subcomment;
