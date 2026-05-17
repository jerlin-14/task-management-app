import { useState } from "react";

function TaskForm() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task === "") return;

    const newTask = {
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);

    setTasks(updatedTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  return (
    <div>

      <h3>Total Tasks: {tasks.length}</h3>

      <h3>
        Completed Tasks:
        {
          tasks.filter((t) => t.completed).length
        }
      </h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">
          Add
        </button>
      </form>

      <div>
        {tasks.map((t, index) => (
          <div className="task-item" key={index}>
            <span
              className={t.completed ? "completed" : ""}
              onClick={() => toggleComplete(index)}
            >
              {t.text}
            </span>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskForm;