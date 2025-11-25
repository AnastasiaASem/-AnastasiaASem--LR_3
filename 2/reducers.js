import _ from "lodash";
import { combineReducers } from "redux";

const comments = (state = {}, action) => {
  // BEGIN (write your solution here)
  
  if (!action || !action.type) {
    return state;
  }

  if (action.type === "TASK_COMMENT_ADD") {
    const comment = action.payload && action.payload.comment;
    if (!comment) {
      return state;
    }

    const newState = { ...state };
    newState[comment.id] = comment;
    return newState;
  }

  if (action.type === "TASK_COMMENT_REMOVE") {
    const id = action.payload && action.payload.id;
    if (id === undefined) {
      return state;
    }
    return _.omit(state, id);
  }

  if (action.type === "TASK_REMOVE") {
    const taskId = action.payload && action.payload.id;
    if (taskId === undefined) {
      return state;
    }

    const filtered = _.omitBy(state, (comment) => comment.taskId === taskId);
    return filtered;
  }

  return state;
  // END
};

const tasks = (state = {}, action) => {
  // BEGIN (write your solution here)
  if (!action || !action.type) {
    return state;
  }

  if (action.type === "TASK_ADD") {
    const task = action.payload && action.payload.task;
    if (!task) {
      return state;
    }
    const newState = { ...state };
    newState[task.id] = task;
    return newState;
  }

  if (action.type === "TASK_REMOVE") {
    const id = action.payload && action.payload.id;
    if (id === undefined) {
      return state;
    }
    return _.omit(state, id);
  }

  return state;
  // END
};

export default combineReducers({
  comments,
  tasks,
});
