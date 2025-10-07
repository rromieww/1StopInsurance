// ฟังก์ชัน Login (ใช้ใน login.html)
function handleLogin(event) {
    event.preventDefault();
  
    const usernameInput = document.getElementById("username");
    if (usernameInput) {
      const username = usernameInput.value.trim();
  
      if (username) {
        // เก็บชื่อผู้ใช้ใน localStorage
        localStorage.setItem("username", username);
  
        // redirect ไปหน้า home-user.html
        window.location.href = "home-user.html";
      } else {
        alert("กรุณากรอกชื่อผู้ใช้");
      }
    }
  }
  
  // ฟังก์ชัน Logout (ใช้ใน home-user.html)
  function handleLogout() {
    localStorage.removeItem("username");
    window.location.href = "index.html";
  }
  
  // โหลดชื่อผู้ใช้ (ใช้ใน home-user.html)
  document.addEventListener("DOMContentLoaded", function () {
    const username = localStorage.getItem("username");
  
    const profileName = document.getElementById("profile-name");
    const welcomeName = document.getElementById("welcome-name");
  
    if (profileName && username) {
      profileName.innerText = username;
    }
    if (welcomeName && username) {
      welcomeName.innerText = username;
    }
  });
  