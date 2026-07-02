

const Password = document.getElementById("Password");
const icon = document.querySelector(".fa-solid");


Password.addEventListener("input", ()=> {
  const value = Password.value;

  if(value.length >= 8) {
    document.getElementById("Characters").textContent = "✅ 8+ Charecter";

  } else {
    document.getElementById("Characters").textContent = "❌ 8+ Charecter";
  }

  if(value = /[A-Z]/.test.value) {
    document.getElementById("Uppercase").textContent = "✅ Uppercase Letter";
  } else {
    document.getElementById("Uppercase").textContent = "❌ Uppercase Letter";
  }

  if(value = /[a-z]/.test.value) {
    document.getElementById("Lowercase").textContent = "✅ Lowercase Letter";
  } else {
    document.getElementById("Lowercase").textContent = "❌ Lowercase Letter";
  }


    if(value = /\d/.test.value) {
    document.getElementById("Numbers").textContent = "✅ Numbers";
  } else {
    document.getElementById("Numbers").textContent = "❌ Numbers";
  }



   if(value = /[!@#$%^&*(),.?":{}|<>]/.test.value) {
    document.getElementById("Symbols").textContent = "✅ Symbols";
  } else {
    document.getElementById("Symbols").textContent = "❌ Symbols";
  }
  
});
