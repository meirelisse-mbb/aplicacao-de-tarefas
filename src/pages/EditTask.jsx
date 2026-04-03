import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask } = useContext(TaskContext);

  const task = getTaskById(id);

  function handleUpdateTask(taskData) {
    updateTask({
      ...task,
      ...taskData,
    });

    navigate("/");
  }

  if (!task) {
    return (
      <div className="empty-state">
        <h3>Tarefa não encontrada</h3>
        <p>Verifique se ela ainda existe na lista.</p>
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h2>Editar Tarefa</h2>
        <p>Atualize os dados da tarefa.</p>
      </div>

      <TaskForm
        initialData={task}
        onSubmit={handleUpdateTask}
        buttonText="Salvar Alterações"
      />
    </section>
  );
}

export default EditTask;