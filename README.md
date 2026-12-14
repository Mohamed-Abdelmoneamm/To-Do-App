# To-Do App

![Vue 3](https://img.shields.io/badge/Vue_3-184F44?style=flat&logo=vuedotjs&logoColor=4FC08D)
![Vue Router](https://img.shields.io/badge/Vue_Router-263447?style=flat&logo=vuedotjs&logoColor=4FC08D)
![Local storage](https://img.shields.io/badge/Local_storage-315064?style=flat)

Add a task on the home page, then open the list to mark it complete, reopen it or delete it. Refresh the page and the list is still there.

The [task list](src/views/showTo.vue) handles each action. The [storage helper](src/components/mixins/mixins.js) reads and writes the list in your browser, so tasks stay on the device where you created them.

## Run locally

```sh
npm install
npm run serve
```

Use `npm run build` for a production build. Use `npm run lint` to check the code.
