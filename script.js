function updateCountdown() {
  // Data urodzin (dzień i miesiąc stały, rok się zmienia)
  const birthday = new Date("August 18, " + new Date().getFullYear() + " 00:00:00");
  const now = new Date();

  // Jeśli urodziny w tym roku już minęły → licz do przyszłego roku
  if (now > birthday) {
    birthday.setFullYear(birthday.getFullYear() + 1);
  }

  const diff = birthday - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("countdown").innerText =
    `${days} dni ${hours}h ${minutes}m ${seconds}s`;

  // Oblicz wiek Uli (ur. 18.08.2012)
  const birthDate = new Date("2012-08-18");
  let age = now.getFullYear() - birthDate.getFullYear();
  const hasBirthdayPassed =
    now.getMonth() > 7 ||
    (now.getMonth() === 7 && now.getDate() >= 18);

  if (!hasBirthdayPassed) {
    age -= 1;
  }

  document.querySelector(".age").innerText = `W tym roku skończysz ${age + 1} lat 🎉`;
}

setInterval(updateCountdown, 1000);
updateCountdown();
