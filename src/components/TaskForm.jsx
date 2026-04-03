import { useState } from "react";

function TaskForm({ onSubmit, initialData = null, buttonText = "Salvar" }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [status, setStatus] = useState(initialData?.status || "pendente");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Preencha o título e a descrição.");
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      status,
    });

    if (!initialData) {
      setTitle("");
      setDescription("");
      setStatus("pendente");
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Título</label>
        <input
          id="title"
          type="text"
          placeholder="Digite o título da tarefa"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          rows="5"
          placeholder="Digite a descrição da tarefa"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="pendente">Pendente</option>
          <option value="concluída">Concluída</option>
        </select>
      </div>

      <button className="btn btn-primary" type="submit">
        {buttonText}
      </button>
    </form>
  );
}

export default TaskForm;