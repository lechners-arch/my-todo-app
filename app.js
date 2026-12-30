const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  addTask(text);
  input.value = "";
});

function addTask(text) {
  const item = document.createElement("li");

  // The checkbox and the task's text
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  label.append(checkbox, " ", text);

  // Cross the task out when it's checked
  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      label.style.textDecoration = "line-through";
    } else {
      label.style.textDecoration = "none";
    }
  });

  // The delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", function () {
    item.remove();
  });

  item.append(label, " ", deleteButton);
  list.append(item);
}