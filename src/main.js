import "./style.css";

document.querySelector("#app").innerHTML = `
  <div class="container">
    <div class="card">
      <h1>Forgot Password</h1>

      <p>
        Enter your registered email address to request a password reset.
      </p>

      <form id="forgotForm">
        <input
          type="email"
          id="email"
          placeholder="Enter your registered email"
          required
        />

        <button type="submit">
          Request Password Reset
        </button>
      </form>

      <p id="message"></p>
    </div>
  </div>
`;

document
  .getElementById("forgotForm")
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      message.textContent = data.message;
    } catch (error) {
      message.textContent = "Unable to connect to server.";
    }
  });