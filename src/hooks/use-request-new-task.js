import { useState } from 'react';

export const useRequestNewTask = (refreshTodos) => {
	const [newTaskCreating, setNewTaskCreating] = useState('');

	const requestNewTask = () => {
		if (!newTaskCreating.trim()) return;
		const taskToAdd = {
			title: newTaskCreating,
			completed: false,
		};

		fetch('http://localhost:3004/todos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify(taskToAdd),
		})
			.then((rawResponse) => rawResponse.json())
			.then(() => {
				refreshTodos();
				setNewTaskCreating('');
			});
	};

	return { newTaskCreating, setNewTaskCreating, requestNewTask };
};
