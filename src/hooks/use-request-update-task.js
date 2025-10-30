import { useState } from 'react';
export const useRequestUpdateTask = (refreshTodos) => {
	const [editId, setEditId] = useState(null);
	const [editText, setEditText] = useState('');
	const requestUpdateTask = (id) => {
		if (!editText.trim()) return;

		fetch(`http://localhost:3004/todos/${id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				title: editText,
			}),
		})
			.then((response) => response.json())
			.then(() => {
				setEditId(null);
				setEditText('');
				refreshTodos();
			});
	};
	return { requestUpdateTask, editId, setEditId, editText, setEditText };
};
