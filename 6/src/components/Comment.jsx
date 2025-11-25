import React from 'react';
import { useSelector } from 'react-redux';

const Comment = ({ commentId }) => {
  // BEGIN (write your solution here)
  const comment = useSelector((state) => {
    const commentsState = state.commentsReducer;
    return commentsState.entities[commentId];
  });

  const author = useSelector((state) => {
    if (!comment) {
      return null;
    }
    const usersState = state.usersReducer;
    return usersState.entities[comment.author];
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
