let taskInput = document.getElementById("taskInput");
let addButton = document.getElementById("addButton");
let taskList = document.getElementById("taskList");

// Ambil data dari localStorage atau set jadi array kosong
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Simpan ke localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render semua tugas ke dalam list
function rendertask() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");
    deleteButton.addEventListener("click", () => {
      deleteTask(index);
    });

    li.appendChild(deleteButton);
    taskList.appendChild(li);
  });
}

// Tambah tugas
function addTask() {
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Mohon isi tugasmu!");
  } else {
    tasks.push(task);
    saveTasks();       // <--- Simpan setelah menambah
    rendertask();
    taskInput.value = "";
  }
}

// Hapus tugas
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();         // <--- Simpan setelah menghapus
  rendertask();
}

// Event listener tombol dan enter
addButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Tampilkan data saat pertama kali halaman dibuka
rendertask();
