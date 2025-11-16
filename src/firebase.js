import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
	apiKey: "AIzaSyC5l8_8aFMdLBXs7CRzQVgJq5lug8MNkw4",
	authDomain: "todosproject-12505.firebaseapp.com",
	projectId: "todosproject-12505",
	storageBucket: "todosproject-12505.firebasestorage.app",
	messagingSenderId: "75568894744",
	appId: "1:75568894744:web:9c1d19e922e5fb9ae9446d",
	measurementId: "G-S0GGM62Z16",
	databaseURL:
		"https://todosproject-12505-default-rtdb.europe-west1.firebasedatabase.app/",
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
