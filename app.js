document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("ageForm");
  const birthdateInput = document.getElementById("birthdate");
  const dayInput = document.getElementById("day");
  const monthInput = document.getElementById("month");
  const yearInput = document.getElementById("year");

  const results = document.getElementById("results");
  const yearsValue = document.getElementById("yearsValue");
  const monthsValue = document.getElementById("monthsValue");
  const daysValue = document.getElementById("daysValue");
  const exactAgeString = document.getElementById("exactAgeString");
  const nextBirthdayDate = document.getElementById("nextBirthdayDate");
  const daysUntilNext = document.getElementById("daysUntilNext");
  const yearProgress = document.getElementById("yearProgress");

  const resetBtn = document.getElementById("resetBtn");
  const copyBtn = document.getElementById("copyBtn");
  const saveBtn = document.getElementById("saveBtn");

  // Handle form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let birthDate;

    if (birthdateInput.value) {
      birthDate = new Date(birthdateInput.value);
    } else if (dayInput.value && monthInput.value && yearInput.value) {
      birthDate = new Date(
        Number(yearInput.value),
        Number(monthInput.value) - 1,
        Number(dayInput.value)
      );
    }

    if (!birthDate || isNaN(birthDate.getTime())) {
      alert("Please enter a valid birth date.");
      return;
    }

    calculateAge(birthDate);
  });

  // Reset functionality
  resetBtn.addEventListener("click", () => {
    form.reset();
    results.hidden = true;
    yearsValue.textContent = "--";
    monthsValue.textContent = "--";
    daysValue.textContent = "--";
    exactAgeString.textContent = "—";
    nextBirthdayDate.textContent = "—";
    daysUntilNext.textContent = "—";
    yearProgress.value = 0;
  });

  // Copy result
  copyBtn.addEventListener("click", () => {
    const text = `Age: ${yearsValue.textContent} years, ${monthsValue.textContent} months, ${daysValue.textContent} days. Next birthday on ${nextBirthdayDate.textContent} (${daysUntilNext.textContent} days left).`;
    navigator.clipboard.writeText(text).then(() => {
      alert("Result copied to clipboard!");
    });
  });

  // Save result locally (localStorage)
  saveBtn.addEventListener("click", () => {
    const data = {
      years: yearsValue.textContent,
      months: monthsValue.textContent,
      days: daysValue.textContent,
      nextBirthday: nextBirthdayDate.textContent,
      daysUntil: daysUntilNext.textContent,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem("lastAgeResult", JSON.stringify(data));
    alert("Result saved locally!");
  });

  // Core calculation
  function calculateAge(birthDate) {
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Exact age string
    exactAgeString.textContent = `${years} years, ${months} months, ${days} days`;

    // Fill values
    yearsValue.textContent = years;
    monthsValue.textContent = months;
    daysValue.textContent = days;

    // Next birthday
    const nextBirthday = new Date(
      today.getFullYear(),
      birthDate.getMonth(),
      birthDate.getDate()
    );

    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const diffTime = nextBirthday - today;
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    nextBirthdayDate.textContent = nextBirthday.toDateString();
    nextBirthdayDate.setAttribute("datetime", nextBirthday.toISOString());
    daysUntilNext.textContent = daysLeft;

    // Year progress
    const startOfYear = new Date(today.getFullYear(), 0, 1);
    const endOfYear = new Date(today.getFullYear() + 1, 0, 1);
    const elapsed = today - startOfYear;
    const total = endOfYear - startOfYear;
    const percent = Math.floor((elapsed / total) * 100);

    yearProgress.value = percent;

    // Show results
    results.hidden = false;
  }

  // Load saved result (optional)
  const saved = localStorage.getItem("lastAgeResult");
  if (saved) {
    const data = JSON.parse(saved);
    yearsValue.textContent = data.years;
    monthsValue.textContent = data.months;
    daysValue.textContent = data.days;
    nextBirthdayDate.textContent = data.nextBirthday;
    daysUntilNext.textContent = data.daysUntil;
    exactAgeString.textContent = `${data.years} years, ${data.months} months, ${data.days} days`;
    results.hidden = false;
  }
});
