

import React, { createContext, useState, useEffect } from "react";
import loadData from "../assets/Data/data/data.json";
import { format } from "date-fns";


// Below is the CreateContext function
export  const  CreateCommentContext = createContext();





// Below is the Comment Provider function
// Start of commentProvide function
export const CommentProvider = ({children}) => {

    // Below code is the useState to load the Data
    const [comments, setComments] = useState(loadData.comments);

    // Start of Date function
    const getDateFormat = () => format(new Date(), "PPpp");
    // End of Date function

    // Below code is the useEffect
    useEffect(() => {
        // setComments(comments)
    }, [comments]);
    // End of UseEffect
    

    // TO ADD COMMENT
    // Start of addComment function
    const addComment = (content, username = "Anonymous") => {
        // Below code is an object of an array of newComment
        const newComment = {
            id: new Date().now,
            content,
            createdAt: getDateFormat(),
            score: 0,
            user: {
                image: {
                    png: "./images/avatars/image-amyrobson.png",
                    webp: "./images/avatars/image-juliusomo.webp",
                },
                username,
            },
            replies: [],
        }

        // Below code is 
        const updated = [...comments, newComment];
        setComments(updated);
        
    }
    // End of addComment function



    // TO REPLY COMMENT
    // Start of replyComment function
    const replyComment = (commentID, replyText, replyingUser = "juliusomo") => {
        const updated = comments.map((comment) => {
            // Check using If statement
            if (comment.id === commentID) {
                const newReply = {
                    id: new Date().now,
                    content: replyText,
                    createdAt: getDateFormat(),
                    score: 0,
                    replyingTo: comment.user.username,
                    user: {
                        image: {
                            png: "./images/avatars/image-amyrobson.png",
                            webp: "./images/avatars/image-juliusomo.webp",
                        },
                        username: replyingUser,
                    },
                };
                return {...comment, replies:[...comment.replies, newReply]};
            }
            return comment;
        });
        setComments(updated);
    }
    // End of replyComment function
    

    // TO UPDATE OR EDIT COMMET
    // Start of editComment function
    const editComment = (id, newComment) => {
        // Check
        const updated = comments.map((comment) =>
            comment.id === id ? 
            {...comment, content:newComment} :
            {
                ...comment, replies: comment.replies.map((post) =>
                    post.id === id ? {...post, content: newComment} : post
                )
            }
        )
        setComments(updated);
    }
    // End of editComment function
    


    // TO DELETE
    // Start of deleteComment function
    const deleteComment = (id) => {
        const updatedFIlter = comments.map((comment) => ({
            ...comment, replies:comment.replies.filter((post) => post.id !== id)
        })).filter((comment) => comment.id !== id)
        setComments(updatedFIlter);
    }
    // End of deleteComment function
    

    // Object odf the ChildrenText
    // const contextValue = {
    //     comments,
    //     addComment,
    //     replyComment,
    //     editComment,
    //     deleteComment,
    // };
    // End of the ChildrenText

    // Below code return the function
    return (
        <CreateCommentContext.Provider value={{comments, addComment, replyComment, editComment, deleteComment}}>
            {children}
        </CreateCommentContext.Provider>
    );

};
// End of commentProvide function


