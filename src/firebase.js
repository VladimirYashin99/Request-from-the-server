import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
	apiKey: 'AIzaSyBGVEtCSqDxjMuDk42AAFvy2bqcHAtn2Sk',
	authDomain: 'todosproject-6276f.firebaseapp.com',
	projectId: 'todosproject-6276f',
	storageBucket: 'todosproject-6276f.firebasestorage.app',
	messagingSenderId: '898613684145',
	appId: '1:898613684145:web:13e00c20eaa5839af97f90',
	databaseURL:
		'https://todosproject-6276f-default-rtdb.europe-west1.firebasedatabase.app/',
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
