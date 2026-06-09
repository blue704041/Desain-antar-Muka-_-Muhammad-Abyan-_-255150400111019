console.log("Script berhasil tersambung");

function toggleDarkMode() {
  document.body.classList.toggle("dark");

  var btn = document.getElementById("darkModeBtn");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️";
  } else {
    btn.textContent = "🌙";
  }
}

function showWorkout(type) {
  var result = document.getElementById("workoutResult");

  if (type === "Cardio Training") {
    result.textContent = "Cardio Training: jogging 20 menit, skipping 10 menit, dan jalan cepat 15 menit.";
  } else if (type === "Strength Training") {
    result.textContent = "Strength Training: push-up, squat, plank, dan lunges masing-masing 3 set.";
  } else {
    result.textContent = "Flexibility: stretching bahu, punggung, pinggang, dan kaki selama 15 menit.";
  }
}

function calculateBMI() {
  var weight = Number(document.getElementById("weight").value);
  var height = Number(document.getElementById("height").value) / 100;
  var result = document.getElementById("bmiResult");

  if (weight <= 0 || height <= 0) {
    result.textContent = "Masukkan berat dan tinggi dengan benar.";
    return;
  }

  var bmi = weight / (height * height);
  var status = "";

  if (bmi < 18.5) {
    status = "Underweight";
  } else if (bmi < 25) {
    status = "Normal";
  } else if (bmi < 30) {
    status = "Overweight";
  } else {
    status = "Obesitas";
  }

  result.textContent = "BMI kamu " + bmi.toFixed(1) + " - " + status;
}

function calculateCalories() {
  var exercise = document.getElementById("exercise").value;
  var duration = Number(document.getElementById("duration").value);
  var result = document.getElementById("calorieResult");

  if (duration <= 0) {
    result.textContent = "Masukkan durasi olahraga dengan benar.";
    return;
  }

  var caloriesPerMinute = 0;

  if (exercise === "jogging") {
    caloriesPerMinute = 8;
  } else if (exercise === "cycling") {
    caloriesPerMinute = 7;
  } else if (exercise === "walking") {
    caloriesPerMinute = 4;
  } else {
    caloriesPerMinute = 6;
  }

  var total = duration * caloriesPerMinute;
  result.textContent = "Estimasi kalori terbakar: " + total + " kcal";
}

var contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value;
    var popup = document.getElementById("popup");
    var successMessage = document.getElementById("successMessage");

    if (popup) {
      popup.classList.add("show");

      setTimeout(function () {
        popup.classList.remove("show");
      }, 3000);
    }

    if (successMessage) {
      successMessage.innerHTML =
        "Terima kasih <strong>" + name + "</strong>, pesan Anda berhasil dikirim.";
    }

    contactForm.reset();
  });
}