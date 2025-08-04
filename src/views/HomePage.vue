<template>
  <div class="main">
    <h1>Add New To Do</h1>
    <form @submit.prevent="addtodo">
      <input
        type="text"
        v-model="todoObj.text"
        placeholder="Enter Yout To Do"
        required
      />

      <br />

      <input
        type="date"
        v-model="todoObj.from"
        placeholder="From"
        style="margin-top: 20px"
        required
      />

      <input
        v-model="todoObj.to"
        type="date"
        placeholder="To"
        style="margin-bottom: 20px; margin-bottom: 20px"
        required
      />

      <br />

      <input type="submit" value="Add" />
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import mixin from "@/components/mixins/mixins";
const { todolist, addToLocalSt } = mixin();
import Swal from "sweetalert2";
//Data

const todoObj = ref({
  id: 1,
  text: "",
  from: "",
  to: "",
  createdAt: "",
  isCompleted: false,
});
//Methods

//Add Todo
const addtodo = () => {
  todoObj.value.id = todolist.value.length + 1;
  todoObj.value.createdAt = new Date();
  todolist.value.push(todoObj.value);

  addToLocalSt();

  //Alert
  Swal.fire({
    title: "Mission Added!",
    text: "Check Show Page",
    icon: "info",
    confirmButtonText: "Ok",
  });
  console.log(todolist.value);
  todoObj.value = {
    id: "",
    text: "",
    from: "",
    to: "",
    createdAt: "",
    isCompleted: false,
  };
};
</script>

<style scoped lang="scss">
.main h1 {
  display: flex;
  justify-content: center;
}

form {
  input[type="text"] {
    width: 50%;
    padding: 10px;
    font-size: 20px;
  }

  input[type="submit"] {
    padding: 10px 20px;
    font-size: 20px;
    background: #42a37b;
    color: white;
    border: 1px solid #42a37b;
    border-radius: 7px;
    margin-left: 20px;
  }
  @media (max-width: 768px) {
    form {
      input[type="text"],
      input[type="date"] {
        width: 90%;
      }

      input[type="submit"] {
        width: 90%;
      }
    }

    h1 {
      font-size: 22px;
    }
  }
}
</style>
