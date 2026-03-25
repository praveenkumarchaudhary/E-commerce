document.addEventListener("DOMContentLoaded", () => {

    let planner = window.loadData("dlm_planner", []);

    const plannerInput = document.getElementById("planner-input");
    const plannerInput2 = document.getElementById("planner2-input");
    const plannerList = document.getElementById("planner-list");
    const saveBtn = document.getElementById("button");

    function renderPlanner() {
        plannerList.innerHTML = "";

        planner.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "card";

            li.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong>${item.task}</strong>
                    (<small>${item.time}</small>)
                </div>
                    <button class="danger" data-index="${index}">Delete</button>
                </div>
                
            `;

            plannerList.appendChild(li);
        });
    }

    renderPlanner();

    saveBtn.addEventListener("click", () => {
        const taskText = plannerInput.value.trim();
        const timeText = plannerInput2.value.trim();

        if (!taskText || !timeText) {
            return;
        }

        planner.push({
            task: taskText,
            time: timeText
        });

        window.saveData("dlm_planner", planner);

        plannerInput.value = "";
        plannerInput2.value = "";

        renderPlanner();
    });

    plannerList.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const index = e.target.getAttribute("data-index");

            planner.splice(index, 1);
            window.saveData("dlm_planner", planner);

            renderPlanner();
        }
    });

});