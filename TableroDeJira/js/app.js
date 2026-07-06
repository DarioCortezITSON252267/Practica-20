import * as state from './state.js';
import * as UI from './ui.js';

const input = document.getElementById('taskInput');
const addBtn = document.querySelector(".btn-add");
const list = document.getElementById('taskList');
document.addEventListener('DOMContentLoaded', async () => {
    await state.fetchTasks();
    UI.render(state.tasks);
});
async function handleAddTask() {
    const text = input.value.trim();
    if (text === '') return; 
    const savedTask = await state.addTask(text); 
    if (savedTask) {
        UI.appendTask(savedTask);
        input.value = '';
    }
}
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAddTask();
});
addBtn.addEventListener('click', handleAddTask);
list.addEventListener('click', async (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const id = parseInt(li.dataset.id);
    if (e.target.classList.contains('btn-delete')) {
        const success = await state.deleteTask(id);
        if (success && li.parentNode) {
            li.parentNode.removeChild(li);
        }
    } else if (e.target.classList.contains('btn-edit')) {
        const task = state.tasks.find(t => t.id === id);
        const newText = prompt('Editar tarea:', task.text);
        
        if (newText !== null && newText.trim() !== '') {
            const success = await state.editTask(id, newText.trim());
            if (success) {
                const span = li.querySelector('span');
                span.textContent = newText.trim();
            }
        }
    } else if (e.target.tagName !== 'BUTTON') {
        const success = await state.toggleTask(id);
        if (success) {
            li.classList.toggle('completed');
        }
    }
});