import { Link } from "react-router-dom";

function TaskItem({ task, onDelete, onToggleStatus }) {
  return (
    <div className={`task-card ${task.status === "concluída" ? "done" : ""}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`badge ${task.status === "concluída" ? "success" : "warning"}`}>
          {task.status}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <small className="task-date">Criada em: {task.createdAt}</small>

      <div className="task-actions">
        <button
          className="btn btn-secondary"
          onClick={() => onToggleStatus(task.id)}
        >
          {task.status === "concluída" ? "Marcar como pendente" : "Concluir"}
        </button>

        <Link className="btn btn-edit" to={`/edit-task/${task.id}`}>
          Editar
        </Link>

        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          Excluir
        </button>
      </div>
    </div>
  );
}

export default TaskItem;