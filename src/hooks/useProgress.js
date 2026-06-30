export default function useProgress(tasks = []) {
  if (!tasks.length) {
    return {
      completed: 0,
      total: 0,
      progress: 0,
    };
  }

  const completed = tasks.filter(task => task.completed).length;

  return {
    completed,
    total: tasks.length,
    progress: Math.round((completed / tasks.length) * 100),
  };
}