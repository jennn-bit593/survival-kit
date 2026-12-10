const boxes = document.querySelectorAll("#list input");
const progress = document.querySelector("#progress");

function showProgress() {
  const done = [...boxes].filter((box) => box.checked).length;
  progress.textContent = `${done} of ${boxes.length} done`;
}

boxes.forEach((box) => {
  box.checked = localStorage.getItem(box.value) === "true";
  box.addEventListener("change", () => {
    localStorage.setItem(box.value, box.checked);
    showProgress();
  });
});

showProgress();
