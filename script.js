document.addEventListener("DOMContentLoaded", function() {
    const downloadBtn = document.getElementById("downloadBtn");

    if (downloadBtn) {
        downloadBtn.addEventListener("click", function () {
            const link = document.createElement("a");
            link.href = "saraa_resume.pdf";
            link.download = "Saraa_Resume.pdf";
            link.click();
        });
    }
});
