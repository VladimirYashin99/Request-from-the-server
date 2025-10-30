import { ref, remove } from 'firebase/database';
import { db } from '../firebase';

export const useRequestDeleteTask = () => {
	const requestDeleteTask = (id) => {
		const todoDbRef = ref(db, `todos/${id}`);

		remove(todoDbRef);
	};
	return { requestDeleteTask };
};
