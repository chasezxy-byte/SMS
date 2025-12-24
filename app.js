import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDlpEYF1y9citpjy2WVo2JvEyuOAqJzG50",
    authDomain: "smss-eee04.firebaseapp.com",
    projectId: "smss-eee04",
    storageBucket: "smss-eee04.firebasestorage.app",
    messagingSenderId: "716142872324",
    appId: "1:716142872324:web:37e388b202c17aac92b251"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Login Function
window.login = () => {
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    signInWithEmailAndPassword(auth, email, pass)
        .catch(error => alert(error.message));
};

// State Management
onAuthStateChanged(auth, user => {
    if (user) {
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        loadStudents();
    } else {
        document.getElementById('login-container').style.display = 'flex';
        document.getElementById('dashboard').style.display = 'none';
    }
});

// Load Students from Firestore
async function loadStudents() {
    const querySnapshot = await getDocs(collection(db, "students"));
    const list = document.getElementById('student-list');
    list.innerHTML = "";
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        list.innerHTML += `
            <tr>
                <td>${data.name}</td>
                <td>${data.grade}</td>
                <td><button onclick="updateAttendance('${doc.id}', '${data.attendance}')">${data.attendance}</button></td>
                <td><input type="number" onchange="updateScore('${doc.id}', this.value)" value="${data.score}"></td>
                <td><button onclick="deleteStudent('${doc.id}')">Delete</button></td>
            </tr>
        `;
    });
}

// Add Student
window.showAddModal = async () => {
    const name = prompt("Enter Student Name:");
    if (name) {
        await addDoc(collection(db, "students"), {
            name: name,
            grade: "12",
            attendance: "Present",
            score: 0
        });
        loadStudents();
    }
};

window.deleteStudent = async (id) => {
    await deleteDoc(doc(db, "students", id));
    loadStudents();
};

window.logout = () => signOut(auth);