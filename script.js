document.addEventListener("DOMContentLoaded", function () {
  const cookieBanner = document.getElementById("cookieBanner");
  const acceptButton = document.getElementById("acceptCookies");

  if (!cookieBanner || !acceptButton) return;

  const cookiesAccepted = localStorage.getItem("cookiesAccepted");

  if (cookiesAccepted === "true") {
    cookieBanner.style.display = "none";
  }

  acceptButton.addEventListener("click", function () {
    localStorage.setItem("cookiesAccepted", "true");
    cookieBanner.style.display = "none";
  });
});