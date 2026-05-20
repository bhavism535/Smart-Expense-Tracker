function login(){

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    if(username === "" || password === ""){

        alert("Please fill all fields");

        return;
    }

    localStorage.setItem("user",username);

    window.location.href =
    "dashboard.html";
}
