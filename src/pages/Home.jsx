import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "../components/TaskItem";

function Home() {
  const { tasks, removeTask, toggleTaskStatus } = useContext(TaskContext);

  return (
    <section>
      <div className="page-header">
        <h2>Minhas Tarefas</h2>
        <p>Gerencie suas tarefas de forma simples e organizada.</p>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>Nenhuma tarefa cadastrada</h3>
          <p>Adicione uma nova tarefa para começar.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={removeTask}
              onToggleStatus={toggleTaskStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;