<script>
let subject = "";

// show subjects
function showSubjects() {
  document.getElementById("subjects").style.display = "block";
}

// select subject
function selectSubject(sub) {
  subject = sub;
  document.getElementById("questionBox").style.display = "block";
}

// ✅ LOGOUT (FIXED)
function logout() {
  alert("Logged out!"); // 🔥 check working

  subject = "";

  document.getElementById("questionBox").style.display = "none";
  document.getElementById("subjects").style.display = "none";

  document.getElementById("chat").innerHTML = "";
  document.getElementById("question").value = "";
}

// solve
async function solve() {
  const question = document.getElementById("question").value;
  const chat = document.getElementById("chat");

  if (!question) return;

  chat.innerHTML += `<p><b>You:</b> ${question}</p>`;
  chat.innerHTML += `<p><i>AI is thinking...</i></p>`;

  const response = await fetch("http://localhost:3000/solve", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question, subject })
  });

  const data = await response.json();

  chat.innerHTML = chat.innerHTML.replace("<p><i>AI is thinking...</i></p>", "");
  chat.innerHTML += `<p><b>AI:</b> ${data.answer}</p>`;

  document.getElementById("question").value = "";
}
</script>