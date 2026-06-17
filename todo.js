        let taskarr = JSON.parse(localStorage.getItem("tasks")) || [];
        let editIndex = null;

        let taskInput = document.getElementById("taskInput");
        const btnaddtodo = document.getElementById("btnaddtodo");
        const container = document.getElementById("container");

        function saveData() {
            localStorage.setItem("tasks", JSON.stringify(taskarr));
        }

        function rendertask() {
            container.textContent = "";

            let counter = 0
            let complet = document.createElement("p");
            const clear = document.createElement("button");
            clear.textContent = "clear Complet Work"
            clear.classList.add("clear")

            clear.addEventListener("click", function () {

                taskarr = taskarr.filter(function (task) {
                    return task.done === false

                })
                rendertask()
            })

            for (let i = 0; i < taskarr.length; i++) {

                if (taskarr[i].done) {
                    counter++
                }

                else if (counter === 0) {
                }

            }

            complet.textContent = `Complet todo: ${counter}/${taskarr.length}`
            container.append(complet)
            container.append(clear)

            for (let i = 0; i < taskarr.length; i++) {

                const card = document.createElement("div");
                let work = document.createElement("p");
                const deleteBtn = document.createElement("button");
                const editBtn = document.createElement("button");
                const doneBtn = document.createElement("button");

                work.textContent = taskarr[i].todo;

                deleteBtn.textContent = "Delete";
                editBtn.textContent = "Edit";

                card.classList.add("card")
                deleteBtn.classList.add("delete")
                editBtn.classList.add("edit")
                doneBtn.classList.add("dones")


                doneBtn.textContent = taskarr[i].done ? "Undo" : "Done";

                // visual style for done
                if (taskarr[i].done) {
                    work.classList.add("done");
                }

                // DONE TOGGLE
                doneBtn.addEventListener("click", function () {
                    taskarr[i].done = !taskarr[i].done;
                    saveData()
                    rendertask();
                });

                // EDIT
                editBtn.addEventListener("click", function () {
                    taskInput.value = taskarr[i].todo;
                    editIndex = i;
                });

                // DELETE
                deleteBtn.addEventListener("click", function () {
                    taskarr.splice(i, 1);
                    saveData()
                    rendertask();
                });

                card.append(work, doneBtn, editBtn, deleteBtn);
                container.append(card);
            }
        }

        btnaddtodo.addEventListener("click", function () {

            if (taskInput.value === "") return;

            if (editIndex === null) {
                taskarr.push({
                    todo: taskInput.value,
                    done: false
                });
            } else {
                taskarr[editIndex].todo = taskInput.value;
                editIndex = null;
            }

            taskInput.value = "";
            saveData();
            rendertask();
        });