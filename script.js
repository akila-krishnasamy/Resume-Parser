document.getElementById("resumeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let fileInput = document.getElementById("resume");
    let jobRole = document.getElementById("jobRole").value;
    

    if (fileInput.files.length === 0) {
        alert("Please upload a resume!");
        return;
    }

    let file = fileInput.files[0];
    alert(`Resume Uploaded: ${file.name} for ${jobRole}`);
});
