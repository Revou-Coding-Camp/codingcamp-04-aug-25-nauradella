let todoList = [];
let editIndex = null;

// Validasi saat tombol Add/Update diklik
function validateForm() {
    const todoInput = document.getElementById('todo-input').value.trim();
    const dateInput = document.getElementById('date-input').value;

    if (!todoInput || !dateInput) {
        alert('Please enter a todo item and a due date.');
        return;
    }

    if (editIndex !== null) {
        updateTodo(todoInput, dateInput);
    } else {
        addTodo(todoInput, dateInput);
    }

    resetForm();
    displayTodos();
    saveTodos(); // ✅ simpan setiap kali menambah/update
}

// Tambah todo baru
function addTodo(task, date) {
    todoList.push({ task, date });
}

// Update todo yang diedit
function updateTodo(task, date) {
    todoList[editIndex] = { task, date };
}

// Tampilkan semua todo (atau hasil filter)
function displayTodos(list = todoList) {
    const todoListElement = document.getElementById('todo-list');
    todoListElement.innerHTML = '';

    if (list.length === 0) {
        todoListElement.innerHTML = `<p class="text-gray-600 text-center">No todos added yet.</p>`;
        return;
    }

    list.forEach((item, index) => {
        todoListElement.innerHTML += `
            <div class="flex justify-between items-center p-3 border-b">
                <span class="text-gray-700 text-lg">${item.task} (${item.date})</span>
                <div class="space-x-2">
                    <button onclick="editTodo(${index})" class="text-yellow-500 hover:underline">Edit</button>
                    <button onclick="deleteTodo(${index})" class="text-red-500 hover:underline">Delete</button>
                </div>
            </div>
        `;
    });
}

// Edit todo
function editTodo(index) {
    const item = todoList[index];
    document.getElementById('todo-input').value = item.task;
    document.getElementById('date-input').value = item.date;

    const addButton = document.querySelector("button[onclick='validateForm()']");
    if (addButton) addButton.textContent = 'Update';

    editIndex = index;
}

// Hapus satu todo
function deleteTodo(index) {
    todoList.splice(index, 1);
    displayTodos();
    resetForm();
    saveTodos(); // ✅ simpan setelah delete
}

// ✅ Perbaikan: Hapus semua todo dan simpan ke localStorage
function clearTodos() {
    if (todoList.length === 0) {
        alert("Todo list is already empty.");
        return;
    }

    if (confirm("Are you sure you want to delete all todos?")) {
        todoList = [];
        saveTodos();     // ✅ simpan perubahan kosong
        resetForm();
        resetFilter();   // Akan panggil displayTodos()
    }
}

// Reset form input dan tombol
function resetForm() {
    document.getElementById('todo-input').value = '';
    document.getElementById('date-input').value = '';
    const addButton = document.querySelector("button[onclick='validateForm()']");
    if (addButton) addButton.textContent = '+ Add';
    editIndex = null;
}

// Filter todo berdasarkan tanggal
function filterTodos() {
    const filterDate = document.getElementById('filter-date').value;
    if (!filterDate) {
        alert("Please select a date to filter.");
        return;
    }

    const filtered = todoList.filter(item => item.date === filterDate);

    if (filtered.length === 0) {
        document.getElementById('todo-list').innerHTML = `<p class="text-gray-600 text-center">No todos found for ${filterDate}.</p>`;
    } else {
        displayTodos(filtered);
    }
}

// Reset filter dan tampilkan semua
function resetFilter() {
    document.getElementById('filter-date').value = '';
    displayTodos();
}

// ✅ Simpan ke localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todoList));
}

// ✅ Muat data dari localStorage saat halaman dibuka
function loadTodos() {
    const stored = localStorage.getItem('todos');
    if (stored) {
        todoList = JSON.parse(stored);
        displayTodos();
    }
}

loadTodos(); // ✅ panggil saat awal halaman dibuka
