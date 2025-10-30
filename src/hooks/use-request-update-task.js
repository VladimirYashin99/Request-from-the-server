import { useState } from 'react';
import { ref, update } from 'firebase/database';
import { db } from '../firebase';

export const useRequestUpdateTask = () => {
	const [editId, setEditId] = useState(null);
	const [editText, setEditText] = useState('');
	const requestUpdateTask = (id) => {
		if (!editText.trim()) return;

		const todoDbRef = ref(db, `todos/${id}`);

		update(todoDbRef, {
			title: editText,
		}).then(() => {
			setEditId(null);
			setEditText('');
		});
	};
	return { requestUpdateTask, editId, setEditId, editText, setEditText };
};
