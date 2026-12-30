const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  const { data, error } = await db
    .from("todos")
    .insert({ title: text })
    .select()
    .single();

  if (error) {
    loginMessage.textContent = "Couldn't save: " + error.message;
    return;
  }

  loginMessage.textContent = "";
  addTask(data);
  input.value = "";
});

function addTask(todo) {
  
const item = document.createElement("li");
  
// The checkbox and the task's text
  
const label = document.createElement("label");
  
const checkbox = document.createElement("input");
  
checkbox.type = "checkbox";
  
checkbox.checked = todo.done;
  
label.append(checkbox, " ", todo.title);
  
// Cross the task out when it's checked
  
function updateLook() {
    
if (checkbox.checked) {
      
label.style.textDecoration = "line-through";
    
} else {
      
label.style.textDecoration = "none";
    
}
  
}
  
updateLook();
  
// Save the change when the checkbox is clicked
  
checkbox.addEventListener("change", async function () {
    
updateLook();
    
const { error } = await db
      
.from("todos")
      
.update({ done: checkbox.checked })
      
.eq("id", todo.id);
    
if (error) {
      
loginMessage.textContent = "Couldn't save: " + error.message;
      
checkbox.checked = !checkbox.checked;
      
updateLook();
    
}
  
});
  
// The delete button
  
const deleteButton = document.createElement("button");
  
deleteButton.textContent = "Delete";
  
deleteButton.addEventListener("click", async function () {
    
const { error } = await db
      
.from("todos")
      
.delete()
      
.eq("id", todo.id);
    
if (error) {
      
loginMessage.textContent = "Couldn't delete: " + error.message;
      
return;
    
}
    
item.remove();
  
});
  
item.append(label, " ", deleteButton);
  
list.append(item);
}


// ---- Database connection and login ----
const db = supabase.createClient(
  
"https://wskkjgelkvfbxhfunvez.supabase.co",
  
"sb_publishable_l3QYuWabACe7GC_Zv2AeWw_STRwKUrb"
);
const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email-input");
const passwordInput = document.querySelector("#password-input");
const loginMessage = document.querySelector("#login-message");
const logoutButton = document.querySelector("#logout-button");
// Show the to-do list only when someone is logged in
async function updateScreen() {
  const { data } = await db.auth.getSession();
  const loggedIn = data.session !== null;

  if (loggedIn) {
    await loadTodos();
  }

  loginForm.hidden = loggedIn;
  form.hidden = !loggedIn;
  list.hidden = !loggedIn;
  logoutButton.hidden = !loggedIn; 
loginForm.hidden = loggedIn;
  
form.hidden = !loggedIn;
  
list.hidden = !loggedIn;
  
logoutButton.hidden = !loggedIn;

  if (loggedIn) {
    loadTodos();
  }
}
loginForm.addEventListener("submit", async function (event) {
  
event.preventDefault();
  
loginMessage.textContent = "Logging in...";
  
const { error } = await db.auth.signInWithPassword({
    
email: emailInput.value,
    
password: passwordInput.value,
  
});
  
if (error) {
    
loginMessage.textContent = "Couldn't log in: " + error.message;
    
return;
  
}
  
loginMessage.textContent = "";
  
passwordInput.value = "";
  
updateScreen();
});
logoutButton.addEventListener("click", async function () {
  
await db.auth.signOut({ scope: "local" });
  
updateScreen();
});
updateScreen();

// Get saved to-dos from the database and show them
async function loadTodos() {
  const { data, error } = await db
    .from("todos")
    .select()
    .order("created_at");

  if (error) {
    loginMessage.textContent = "Couldn't load your to-dos: " + error.message;
    return;
  }

  list.replaceChildren();
  for (const todo of data) {
    addTask(todo);
  }
}