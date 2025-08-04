import { ref, onMounted } from "vue";

const addtodo = () => {
  const todolist = ref([]);
  //Set Local Storage
  const addToLocalSt = () => {
    localStorage.setItem("todos", JSON.stringify(todolist.value));
  };
  //Update ToDoList & Save Local Storage
  const updateTodolist = () => {
    if (localStorage.getItem("todos")) {
      todolist.value = JSON.parse(localStorage.getItem("todos"));
    }
  };
  //Hooks
  onMounted(() => {
    updateTodolist();
  });
  return { todolist, addToLocalSt };
};

export default addtodo;
