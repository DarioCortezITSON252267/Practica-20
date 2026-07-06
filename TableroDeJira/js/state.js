const API_URL = 'http://localhost:8080/TaskAPI/api/task';
export let tasks = [];
export const fetchTasks = async () => {
    try {
        const response = await fetch(API_URL);
        tasks = await response.json();
        return tasks;
    } catch (error) {
        console.error("Error cargando tareas:", error);
    }
};

export const addTask = async (text) => {
    const newTask = { text, completed: false }; 
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });
        const savedTask = await response.json();
        tasks.push(savedTask);
        return savedTask; 
    } catch (error) {
        console.error("Error creando tarea:", error);
    }
}
export const deleteTask = async (id) => {
    try {
        await fetch(`${API_URL}?id=${id}`, {
            method: 'DELETE'
        });
        tasks = tasks.filter(t => t.id !== id);
        return true;
    } catch (error) {
        console.error("Error eliminando tarea:", error);
        return false;
    }
};

export const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return false;

    const updatedTask = { ...task, completed: !task.completed };
    
    try {
        const response = await fetch(API_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedTask)
        });
        const savedTask = await response.json();
        task.completed = savedTask.completed; 
        return true;
    } catch (error) {
        console.error("Error actualizando tarea:", error);
        return false;
    }
};

export const editTask = async (id, newText) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return false;

    const updatedTask = { ...task, text: newText };

    try {
        const response = await fetch(API_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedTask)
        });
        const savedTask = await response.json();
        task.text = savedTask.text; 
        return true;
    } catch (error) {
        console.error("Error editando tarea:", error);
        return false;
    }
};