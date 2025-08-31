// Countdown timer
function startCountdown(durationInSeconds) {
  const timerElement = document.getElementById("timer");
  let remaining = durationInSeconds;

  function updateTimer() {
    const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
    const seconds = String(remaining % 60).padStart(2, '0');
    timerElement.textContent = `${hours}h ${minutes}m ${seconds}s`;

    if (remaining > 0) {
      remaining--;
      setTimeout(updateTimer, 1000);
    } else {
      timerElement.textContent = "Offer Ended";
    }
  }

  updateTimer();
}

// Start with 2 hours (7200 seconds)
startCountdown(7200);
