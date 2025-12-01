


import React, {useContext, useState} from 'react'
import Plus from "../assets/Data/data/images/icon-plus.svg";
import Minus from "../assets/Data/data/images/icon-minus.svg";
import ReplyIcon from "../assets/Data/data/images/icon-reply.svg";
import EditIcon from "../assets/Data/data/images/icon-edit.svg";
import DeleteIcon from "../assets/Data/data/images/icon-delete.svg";
import { CreateCommentContext } from '../context/CreateContext';
import SubComment from './SubComment';


const CommentCard = ({comment}) => {

  const { replyComment, editComment, deleteComment } = useContext(CreateCommentContext);
  const [score, setScore] = useState(comment.score);
  const [replyText, setReplyText] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.content);

  // HandleScore function
  const handleScore = (type) => {
    setScore((prev) => (type === "plus" ? prev + 1 : Math.max(prev - 1, 0)));
  }

  // Start of HandleRely function
  const handleReply = () => {
    if (!replyText.trim()) return;
    replyComment(comment.id, replyText);
    setReplyText("");
    setIsReplying(false);
  };
  // End of HandleRely function


  // Start of handleEdit function
  const handleEdit = () => {
    editComment(comment.id, editText);
    setIsEditing(false);
  }
  // End of handleEdit function



  return (
    <div className="container flex flex-col mb-4 bg-gray-50 rounded-xl shadow-sm mx-auto px-2 py-2 sm:px-6 lg:px-8">
      <div className="max-w-7xl flex flex-col md:flex-row lg:flex-row mx-auto px-2 py-2">
        {/* STart of Score DIv */}
        <div className="hidden md:flex lg:flex flex-col mr-3 bg-gray-200 rounded-xl w-10 h-24 justify-between items-center py-3">
          <img src={Plus} alt="Increament Icon"
          className="w-3 h-3 cursor-pointer"
          onClick={() => handleScore("plus")}
          />
          <span className="font-bold text-gray-700">{score}</span>
          <img src={Minus} alt="Decreament Icon"
            className="w-3 h-3 cursor-pointer"
            onClick={() => handleScore("minus")}
          />
        </div>
        {/* End of Score DIv */}


        {/* Start of Comment div */}
        <div className="flex-1">
          {/* Start of user Profile */}
          <div className="flex flex-row justify-between items-center mb-2 gap-35">
            <div className="flex flex-row items-center space-x-3 mr-35">
              <img src={comment.user?.image?.png || ""} alt="user Picture" className="w-8 h-8 rounded-full"/>
              <p className="font-bold">{comment.user?.username}</p>
              <p className="text-gray-500 text-sm">{comment.createdAt}</p>
            </div> 

            <div className="hidden md:flex lg:flex">
              <p className="flex items-center text-blue-500 hover:text-blue-700 transition-colors cursor-pointer gap-1"
                onClick={() => setIsReplying(!isReplying)}
              >
                <img src={ReplyIcon} alt="reply Icon" />
                Reply
              </p>
            </div>
          </div>
          {/* End of user Profile */}

          {/* Start of the comment div*/}
          <div className="">
            {
              isEditing? (
                <div className="flex items-center space-x-2">
                  <input type="text" 
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className ="flex-1 border px-2 py-1 rounded"
                  />
                  <button onClick={handleEdit} 
                  className="bg-blue-600 text-white px-3 py-1 rounded cursor-pointer"
                  >
                    Save
                  </button>
                </div>

              )  :
              (
                <p className="text-gray-700 mb-3 text-lg md:text-xl max-w-xl pl-2">
                  {comment.content}
                </p>
              )
            }

            {/* Replies Comments */}
            {comment.replies?.length > 0 && <SubComment com={comment}/>}

            {/* Start of Reply Input */}
            {isReplying && (
              <div className="">
                <input type="text" 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Add a reply..."
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-1 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  className="bg-blue-600 text-white rounded-lg px-3 py-1 hover:bg-blue-700 cursor-pointer"
                  onClick={handleReply}
                >Send</button>
              </div>
            )}
            {/* End of Reply Input */}
          </div>
          {/* End of the comment div*/}
        </div>
        {/* End of Comment div */}

        {/* START OF SMALL SCREEN DIV */}
        <div className="flex flex-row justify-between md:hidden lg:hidden">
          {/* STart of Score DIv */}
          <div className="flex flex-row  md:flex-col lg:flex-col mr-3 bg-gray-200 rounded-xl w-24 h-10 justify-between items-center py-3 px-3">
            <img src={Plus} alt="Increament Icon"
            className="w-3 h-3 cursor-pointer"
            onClick={() => handleScore("plus")}
            />
            <span className="font-bold text-gray-700">{score}</span>
            <img src={Minus} alt="Decreament Icon"
              className="w-3 h-3 cursor-pointer"
              onClick={() => handleScore("minus")}
            />
          </div>
          {/* End of Score DIv */}  

          {/* START OF BUTTON FOR THE SMALL SCREEN */}
          <div className="flex">
            <p className="flex items-center text-blue-500 hover:text-blue-700 transition-colors cursor-pointer gap-1"
              onClick={() => setIsReplying(!isReplying)}
            >
              <img src={ReplyIcon} alt="reply Icon" />
              Reply
            </p>
            </div>
          {/* END OF BUTTON FOR THE SMALL SCREEN */}
        </div>
        {/* END OF SMALL SCREEN DIV */}
      </div>


      
    </div>
  )
}

export default CommentCard
