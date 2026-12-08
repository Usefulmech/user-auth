const accountView = document.querySelector("#account-view");
const welcomeView = document.querySelector("#welcome-view");
const loginTab = document.querySelector("#login-tab");
const signupTab = document.querySelector("#signup-tab");
const loginForm = document.querySelector("#login-form");
const signupForm = document.querySelector("#signup-form");
const message = document.querySelector("#message");

function showMessage(text, isSuccess = false) {
  message.textContent = text;
  message.classList.toggle("is-success", isSuccess);
}

function selectForm(formName) {
  const isLogin = formName === "login";
  loginTab.classList.toggle("is-active", isLogin);
  signupTab.classList.toggle("is-active", !isLogin);
  loginTab.setAttribute("aria-selected", String(isLogin));
  signupTab.setAttribute("aria-selected", String(!isLogin));
  loginForm.hidden = !isLogin;
  signupForm.hidden = isLogin;
  showMessage("");
}

async function submitForm(form, endpoint, submitButton) {
  const buttonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "Please wait...";

  try {
    const response = await fetch(`http://127.0.0.1:8000${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const result = await response.json();

    if (!response.ok) {
      const detail = Array.isArray(result.detail)
        ? result.detail.map((error) => error.msg).join(" ")
        : result.detail;
      throw new Error(detail || "Something went wrong. Please try again.");
    }

    return result;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = buttonText;
  }
}

loginTab.addEventListener("click", () => selectForm("login"));
signupTab.addEventListener("click", () => selectForm("signup"));

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = signupForm.querySelector('button[type="submit"]');

  try {
    const user = await submitForm(signupForm, "/api/signup", submitButton);
    signupForm.reset();
    document.querySelector("#login-email").value = user.email;
    selectForm("login");
    showMessage("Your account is ready. Log in to continue.", true);
  } catch (error) {
    showMessage(error.message);
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = loginForm.querySelector('button[type="submit"]');

  try {
    const user = await submitForm(loginForm, "/api/login", submitButton);
    document.querySelector("#welcome-title").textContent = `Welcome, ${user.name}`;
    document.querySelector("#welcome-email").textContent = user.email;
    accountView.hidden = true;
    welcomeView.hidden = false;
  } catch (error) {
    showMessage(error.message);
  }
});

document.querySelector("#logout-button").addEventListener("click", () => {
  welcomeView.hidden = true;
  accountView.hidden = false;
  loginForm.reset();
  selectForm("login");
});
