const API_URL = "https://jsonplaceholder.typicode.com/todos";

async function todoManager() {
    try {
        console.log("[1] First 5 Todos:");
        const { data: todoList } = await axios.get(API_URL, {
            params: { _limit: 5 }
        });
        todoList.forEach(item => {
            console.log(`${item.id}. "${item.title}"`);
        });
    } catch (err) {
        console.error("Failed to fetch todos:", err.message);
    }

    try {
        console.log("\n[2] Creating a new todo...");
        const todoPayload = {
            title: "Learn Axios",
            completed: false,
            userId: 1
        };
        const { data: createdTodo } = await axios.post(API_URL, todoPayload);
        console.log("Created Todo:", createdTodo);
    } catch (err) {
        console.error("Failed to create todo:", err.message);
    }

    const targetId = 1;
    try {
        console.log("\n[3] Updating todo with ID:", targetId);
        const updatedPayload = {
            title: "delectus aut autem",
            completed: true,
            userId: 1
        };
        const { data: updatedTodo } = await axios.put(`${API_URL}/${targetId}`, updatedPayload);
        console.log("Updated Todo:", updatedTodo);
    } catch (err) {
        console.error("Failed to update todo:", err.message);
    }

    try {
        console.log("\n[4] Deleting todo with ID:", targetId);
        const response = await axios.delete(`${API_URL}/${targetId}`);
        console.log("Todo removed successfully.");
        console.log("Status Code:", response.status);
    } catch (err) {
        console.error("Failed to delete todo:", err.message);
    }
}

todoManager();
