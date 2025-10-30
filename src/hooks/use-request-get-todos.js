import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';
export const useRequestGetTodos = (setOriginalTodos, setTodos) => {
	const [isLoading, setIsLoading] = useState(true);
	useEffect(() => {
		const todosDbRef = ref(db, 'todos');

		return onValue(todosDbRef, (snapshot) => {
			const loadedTodos = snapshot.val() || [];
			// const todosArray = Object.entries(loadedTodos).map(([id, todo]) => ({
			// 	id,
			// 	...todo,
			// }));
			console.log(loadedTodos);
			setTodos(loadedTodos);
			setOriginalTodos(loadedTodos);
			setIsLoading(false);
		});
	}, []);
	return {
		isLoading,
	};
};
