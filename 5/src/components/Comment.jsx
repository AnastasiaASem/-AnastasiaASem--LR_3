import React from 'react';
import { useSelector } from 'react-redux';

const Comment = ({ commentId }) => {
  // BEGIN (write your solution here)
  const comment = useSelector((state) => {
    const allComments = state.commentsReducer.comments;
    const currentComment = allComments.find((c) => c.id === commentId);
    return currentComment;
  });
  
  const author = useSelector((state) => {
    if (!comment) {
      return null;
    }
    const allUsers = state.usersReducer.users;
    const currentAuthor = allUsers.find((user) => user.id === comment.author);
    return currentAuthor;
  });
  // END

  if (!author || !comment) {
    return null;
  }

  return (
    <>
      <h5 className="card-title">{ author.name }</h5>
      <p className="card-text">{ comment.text }</p>
    </>
  );
};

export default Comment;
