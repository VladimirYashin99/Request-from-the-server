import { useState } from 'react';
import { ref, push } from 'firebase/database';
import { db } from '../firebase';

export const useRequestNewTask = () => {
	const [newTaskCreating, setNewTaskCreating] = useState('');
	const requestNewTask = () => {
		if(newTaskCreating.trim() === '') return
		const todosDbRef = ref(db, 'todos');

		push(todosDbRef, {
			title: newTaskCreating,
			completed: false,
		}).then(() => {
			setNewTaskCreating('');
		});
	};

	return { newTaskCreating, setNewTaskCreating, requestNewTask };
};
