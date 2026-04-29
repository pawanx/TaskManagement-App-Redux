const initialState = { tasks: [], totalTasks: 0 };

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TASK": {
      const updateTasks = [...state.tasks, action.payload];
      const totalTasks = updateTasks.length;

      return {
        ...state,
        tasks: updateTasks,
        totalTasks: totalTasks,
      };
    }

    case "REMOVE_TASK": {
      const updateTasks = state.tasks.filter((t) => t.id !== action.payload);
      const totalTasks = updateTasks.length;

      return {
        ...state,
        tasks: updateTasks,
        totalTasks: totalTasks,
      };
    }

    case "TOGGLE_TASK": {
      const updateTasks = state.tasks.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task,
      );
      return {
        ...state,
        tasks: updateTasks,
      };
    }
    default:
      return state;
  }
};

export default taskReducer;
