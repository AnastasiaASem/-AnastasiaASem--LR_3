import omit from "lodash/omit";
import { legacy_createStore as createStore } from "redux";

// BEGIN (write your solution here)
const initialState = {};

const tasksReducer = (state = initialState, action) => {
  if (!action || !action.type) {
    return state;
  }

  if (action.type === "TASK_ADD") {
    const taskFromPayload = action.payload && action.payload.task;
    if (!taskFromPayload) {
      return state;
    }
    const newState = { ...state };
    newState[taskFromPayload.id] = taskFromPayload;
    return newState;
  }

  if (action.type === "TASK_REMOVE") {
    const idForRemove = action.payload && action.payload.id;
    if (idForRemove === undefined) {
      return state;
    }

    const newState = omit(state, idForRemove);
    return newState;
  }

  return state;
};

const generateStore = (preloadedState) => {
  const startState = preloadedState || initialState;
  const store = createStore(tasksReducer, startState);
  return store;
};

export default generateStore;
// END
