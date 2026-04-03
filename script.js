function handleClick() {
  const btn = document.getElementById("btn");

  // Loading state
  btn.classList.add("loading");
  btn.innerHTML = '<div class="spinner"></div> Loading';
  btn.disabled = true;

  // Simulate API delay
  setTimeout(() => {
    btn.classList.remove("loading");
    btn.classList.add("success");
    btn.innerHTML = "✔ Success";

    // Reset after some time
    setTimeout(() => {
      btn.classList.remove("success");
      btn.innerHTML = "Submit";
      btn.disabled = false;
    }, 2000);
  }, 2000);
}
