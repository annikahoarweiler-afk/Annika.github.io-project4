// Array to store planned meals
let meals = [];

// Function to check whether a meal name is valid
function validateMeal(mealName) {
    if (mealName.trim() === "") {
        return false;
    }

    return true;
}

// Function to add a meal
function addMeal() {
    // Get the user's meal information
    const day = document.getElementById("day").value;
    const mealType = document.getElementById("mealType").value;
    const mealName = document.getElementById("mealName").value;

    // Check that a meal name was entered
    if (!validateMeal(mealName)) {
        alert("Please enter a meal name.");
        return;
    }

    // Create a meal object
    const meal = {
        day: day,
        mealType: mealType,
        mealName: mealName,
        completed: false
    };

    // Add the meal to the array
    meals.push(meal);

    // Update the displayed meals
    displayMeals();

    // Clear the entry fields
    clearForm();
}

// Function to display all planned meals
// Function to display all planned meals
function displayMeals() {
    const mealList = document.getElementById("meal-list");

    // Clear the current display
    mealList.innerHTML = "";

    // List of days for the weekly calendar
    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    // Loop through each day
    for (let d = 0; d < days.length; d++) {
        const day = days[d];

        // Create a calendar box for the day
        const dayCard = document.createElement("div");
        const dayHeading = document.createElement("h3");

        dayCard.className = "day-card";
        dayHeading.textContent = day;

        dayCard.appendChild(dayHeading);

        // Find meals planned for this day
        for (let i = 0; i < meals.length; i++) {
            const meal = meals[i];

            if (meal.day === day) {

                // Create elements for the meal
                const mealItem = document.createElement("div");
                const mealText = document.createElement("span");
                const mealCheckbox = document.createElement("input");
                const deleteButton = document.createElement("button");

                // Add meal information
                mealText.textContent =
                    meal.mealType + ": " + meal.mealName;

                // Create the completion checkbox
                mealCheckbox.type = "checkbox";
                mealCheckbox.checked = meal.completed;

                // Update meal when checkbox is clicked
                mealCheckbox.addEventListener("change", function() {
                    meals[i].completed = mealCheckbox.checked;
                    displayMeals();
                });

                // Create delete button
                deleteButton.textContent = "Delete";

                deleteButton.addEventListener("click", function() {
                    deleteMeal(i);
                });

                // Add styling classes
                mealItem.className = "meal-item";

                if (meal.completed) {
                    mealItem.classList.add("completed");
                }

                // Put everything together
                mealItem.appendChild(mealCheckbox);
                mealItem.appendChild(mealText);
                mealItem.appendChild(deleteButton);

                dayCard.appendChild(mealItem);
            }
        }

        // Add the day to the weekly calendar
        mealList.appendChild(dayCard);
    }
}

// Function to delete a meal
function deleteMeal(index) {
    // Remove the selected meal from the array
    meals.splice(index, 1);

    // Update the displayed meals
    displayMeals();
}

// Function to clear the entry fields
function clearForm() {
    document.getElementById("mealName").value = "";
    document.getElementById("day").selectedIndex = 0;
    document.getElementById("mealType").selectedIndex = 0;
}