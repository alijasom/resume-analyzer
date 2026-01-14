document.getElementById("analyzeBtn").onclick = () => {
  const file = document.getElementById("resume").files[0];
  const job = document.getElementById("job").value.trim();
  

  if (!file) {
    alert("Upload resume PDF");
    return;
  }
  if (!job) {
    alert("Paste job description");
    return;
  }


  const fd = new FormData();
  fd.append("resume", file);
  fd.append("job", job);
  document.getElementById("loader").classList.remove("hidden");
  analyzeBtn.disabled=true;
  

  fetch("/analyze", {
    method: "POST",
    body: fd
  })
  .then(r => r.json())
  .then(data => {
    document.getElementById("loader").classList.add("hidden");
    analyzeBtn.disabled=false;
  // Score text
  document.getElementById("scoreText").innerText = data.score;

  // Progress bar
  const fill = document.getElementById("progressFill");
  fill.style.width = data.score + "%";

  // Matched skills
  const matchedDiv = document.getElementById("matchedSkills");
  matchedDiv.innerHTML = "";

  if (data.matched.length === 0) {
    matchedDiv.innerHTML = "<span>None</span>";
  } else {
    data.matched.forEach(skill => {
      matchedDiv.innerHTML +=
        `<span class="skill matched">${skill}</span>`;
    });
  }

  // Missing skills
  const missingDiv = document.getElementById("missingSkills");
  missingDiv.innerHTML = "";

  if (data.missing.length === 0) {
    missingDiv.innerHTML = "<span>None</span>";
  } else {
    data.missing.forEach(skill => {
      missingDiv.innerHTML +=
        `<span class="skill missing">${skill}</span>`;
    });
  }
})
.catch(err => {
    document.getElementById("loader").classList.add("hidden");
    analyzeBtn.disabled=false;
    console.error(err);
});
}


