function login(event) {
     event.preventDefault();

     const email = document.getElementById("email").value;
     const password = document.getElementById("password").value;

     fetch("http://localhost:8080/api/users/login", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ email, password })
     })
     .then(response => {
       if (!response.ok) {
         throw new Error("Invalid credentials");
       }
       return response.json();
     })
     .then(data => {
       sessionStorage.setItem("username", data.username);
       sessionStorage.setItem("userId", data.id);
       sessionStorage.setItem("role", data.role);

       if (data.role === "ADMIN") {
         window.location.href = "admin-dashboard.html";
       } else {
         window.location.href = "product.html";
       }
     })
     .catch(error => {
       alert("Login failed: " + error.message);
     });
   }
