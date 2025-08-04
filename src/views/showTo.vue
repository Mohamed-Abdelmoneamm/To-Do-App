<template>
  <div class="main">
    <h1>Show To Do's</h1>
    <table style="width: 100%" v-if="todolist.length">
      <thead>
        <tr>
          <th>Text</th>
          <th>From</th>
          <th>To</th>
          <th>Created At</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(todo, i) in todolist"
          :key="todo.id"
          :style="`${
            todo.isCompleted ? 'background:#b8ecd0' : 'background: transparent;'
          }`"
        >
          <td>{{ todo.text }}</td>
          <td>{{ todo.from }}</td>
          <td>{{ todo.to }}</td>
          <td>{{ new Date(todo.createdAt).toLocaleDateString() }}</td>
          <td>
            <div>
              <button @click="markCompleted(todo)" class="comp">
                {{ todo.isCompleted ? "In Compleated" : "Complete It" }}
              </button>
              <button @click="delTodo(i)" class="del">Delete</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <h1 v-else style="line-height: 10">No ToDo's To Show</h1>
  </div>
</template>

<script setup>
// import { ref } from "vue";
import mixins from "@/components/mixins/mixins";
const { todolist, addToLocalSt } = mixins();
import Swal from "sweetalert2";

//Methods
//Complete Btn Function
const markCompleted = (todo) => {
  todo.isCompleted = !todo.isCompleted;
  //Sweet Alert
  Swal.fire({
    title: "Mission Completed!",
    text: `Yoy Have Completed ${todo.text}`,
    icon: "success",
    confirmButtonText: "Ok",
  });
  addToLocalSt();
};
//Delete Btn Function
const delTodo = (i) => {
  todolist.value.splice(i, 1);
  //Sweet Alert
  Swal.fire({
    title: "Mission Deleted!",
    text: ` Deleted`,
    icon: "error",
    confirmButtonText: "Ok",
  });
  addToLocalSt();
};
</script>

<style scoped lang="scss">
table {
  tr,
  td,
  th {
    border: 1px solid #ddd;
    padding: 10px;
  }
  td {
    .comp {
      background-color: #349f5f;
      color: white;
      padding: 5px 10px;
      font-size: 17px;
      border: 1px solid #349f5f;
      border-radius: 7px;
      margin-right: 5px;
    }
    .del {
      background-color: #a00e0e;
      color: white;
      padding: 5px 10px;
      font-size: 17px;
      border: 1px solid #a00e0e;
      border-radius: 7px;
    }
  }
}
</style>
