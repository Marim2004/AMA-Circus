window.onload = function() {
  // checks if logedin or not
  if (localStorage.getItem("isLoggedIn") === "true") {
    return;  
  }
  // create the background
  let overlay = document.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.background = "rgba(0,0,0,0.6)";
  overlay.style.display = "flex";
  overlay.style.justifyContent = "center";
  overlay.style.alignItems = "center";
  overlay.style.zIndex = "9999";

  // create the box
  let box = document.createElement("div");
  box.style.background = "white";
  box.style.padding = "30px";
  box.style.borderRadius = "15px";
  box.style.textAlign = "center";
  box.style.width = "320px";
  box.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";

  // what inside the box
  box.innerHTML = `
    <h2>AMA</h2>
    <input type="text" id="username" placeholder="UserName" style="
      width: 90%; padding: 10px; margin-bottom: 10px; border-radius: 8px; border: 1px solid #ccc;">
    <input type="password" id="password" placeholder="Password" style="
      width: 90%; padding: 10px; margin-bottom: 15px; border-radius: 8px; border: 1px solid #ccc;">
    <br>
    <button id="loginBtn" style="
      background: rgba(193, 32, 64, 0.9); color: white; padding: 10px 20px; border: none;
      border-radius: 8px; cursor: pointer; font-size: 16px;">Login</button>
    <p style="margin-top: 15px; font-size: 14px;">
      Do not have an account ? <a href="#" id="signupLink" style="color: #007bff;">Create account</a>
    </p>
    <div id="msgContainer" style="margin-top:10px; min-height:28px;"></div>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  // when pressed login
  document.getElementById("loginBtn").onclick = function() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const msgContainer = document.getElementById("msgContainer");
    const logoutLink = document.getElementById("logoutLink");

    if (user === "" || pass === "") {
      msgContainer.innerHTML = `<span style="color:#a94442; background:#f2dede; padding:6px 10px; border-radius:6px; display:inline-block;">
        Please enter the username and password!
      </span>`;
    } else {
      msgContainer.innerHTML = `<span style="color:#155724; background:#d4edda; padding:6px 10px; border-radius:6px; display:inline-block;">
        Login successful ✅
      </span>`;

      // stores login information
      localStorage.setItem("isLoggedIn", "true");

      // Time for the message
      setTimeout(() => {
        overlay.remove(); // Hide login
      }, 1500);
    }
  };

  document.getElementById("signupLink").onclick = function() {
    window.location.href = "project_Info.html"; 
  };
};

if (logoutLink) {
  logoutLink.onclick = function (e) {
    e.preventDefault(); 
    localStorage.removeItem("isLoggedIn"); // Clear login 
    window.location.reload(); // The page reloads to show the login 
  };
}

