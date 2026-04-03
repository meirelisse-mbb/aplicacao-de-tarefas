import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";

function AddTask() {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  function handleAddTask(taskData) {
    addTask(taskData);
    navigate("/");
  }

  return (
    <section>
      <div className="page-header">
        <h2>Adicionar Tarefa</h2>
        <p>Preencha os dados abaixo para criar uma nova tarefa.</p>
      </div>

      <TaskForm onSubmit={handleAddTask} buttonText="Adicionar" />
    </section>
  );
}

export default AddTask;