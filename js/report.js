
// Get the report form
const reportForm = document.getElementById("reportForm");

// Read product name from URL
const params = new URLSearchParams(window.location.search);
const productName = params.get("product");

// Prefill product name if available
if (productName) {
    document.getElementById("reportedItem").value = productName;
    document.getElementById("subject").value = "Product Complaint";
}

// Handle report submission
reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const subject = document.getElementById("subject").value;
    const reportedItem = document.getElementById("reportedItem").value.trim();
    const reason = document.getElementById("reason").value;
    const description = document.getElementById("description").value.trim();

    if (!subject || !reportedItem || !reason || !description) {
        alert("Please fill in all the fields.");
        return;
    }

    const reports = getData("farmReports");

    const newReport = {
        id: Date.now().toString(),
        subject: subject,
        reportedItem: reportedItem,
        reason: reason,
        description: description,
        status: "Pending",
        date: new Date().toLocaleDateString()
    };

    reports.push(newReport);

    saveData("farmReports", reports);

    alert("Your report has been submitted successfully!");

    reportForm.reset();

    window.location.href = "FLHomepage.html";

});
