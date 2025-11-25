const logger = (store) => (next) => (action) => {
  console.group(action.type);
  console.info("dispatching", action);
  const result = next(action);
  console.log("next state", store.getState());
  console.groupEnd();
  return result;
};

const addDate = (store) => (next) => (action) => {
  // BEGIN (write your solution here)
if (!action || !action.type) {
    return next(action);
  }
  if (action.type === "TASK_ADD") {
    const payload = action.payload || {};
    const task = payload.task;
    if (!task) {
      return next(action);
    }
    const today = new Date();
    const formattedDate = today.toLocaleDateString("ru-RU");
    const newTask = { ...task };
    newTask.text = `Задача на ${formattedDate}: ${task.text}`;

    const newAction = {
      ...action,
      payload: {
        ...payload,
        task: newTask,
      },
    };

    return next(newAction);
  }
  return next(action);
  // END
};

export default { logger, addDate };
