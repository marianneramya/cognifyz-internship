// 1. Change workout button color

function changeWorkoutStatus() {
  let button = document.getElementById("workoutButton");

  button.innerHTML = "Workout Completed! 💪";

  button.style.backgroundColor = "green";
}

// 2. Greeting based on current time

function showGreeting() {
  let hour = new Date().getHours();

  if (hour < 12) {
    alert("Good Morning! 🌅 Time for a workout!");
  } else if (hour < 18) {
    alert("Good Afternoon! ☀️ Keep yourself active!");
  } else {
    alert("Good Evening! 🌙 Don't forget to stretch!");
  }
}

// 3. Calculate calories based on exercise

function calculateCalories() {
  let exercise = Number(document.getElementById("exercise").value);

  let duration = Number(document.getElementById("duration").value);

  let calories = exercise * duration;

  document.getElementById("calorieResult").innerHTML =
    "🔥 You burned approximately " + calories + " calories!";
}
