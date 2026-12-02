
const fields = {
    institute: "outInstitute",
    batch: "outBatch",
    name: "outName",
    course: "outCourse",
    branch: "outBranch",
    idno: "outId",
    father: "outFather",
    contact: "outContact",
    dob: "outDob",
    blood: "outBlood",
    address: "outAddress",
    emergency: "outEmergency"
};

// Automatically update ID card
Object.keys(fields).forEach(function(id) {

    document.getElementById(id).addEventListener("input", function() {

        let value = this.value.trim();

        document.getElementById(fields[id]).textContent =
            value || (id === "institute" || id === "batch" ? "" : "—");

    });

});

// Student photo upload
document.getElementById("photo").addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image!");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const img = document.getElementById("outPhoto");

        img.src = event.target.result;
        img.style.display = "block";

        document.getElementById("photoText").style.display = "none";

    };

    reader.readAsDataURL(file);

});

// Campus image upload
document.getElementById("campus").addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image!");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const img = document.getElementById("outCampus");

        img.src = event.target.result;
        img.style.display = "block";

    };

    reader.readAsDataURL(file);

});

// Reset form
function resetForm() {

    document.querySelectorAll(".form input").forEach(function(input) {

        if (input.id === "institute") {
            input.value = "SR Institute of Management & Technology";
        }
        else if (input.id === "batch") {
            input.value = "2025-29";
        }
        else {
            input.value = "";
        }

    });

    document.getElementById("outPhoto").src = "";
    document.getElementById("outPhoto").style.display = "none";

    document.getElementById("photoText").style.display = "block";

    document.getElementById("outCampus").src = "";
    document.getElementById("outCampus").style.display = "none";

    Object.keys(fields).forEach(function(id) {

        const output = document.getElementById(fields[id]);

        if (id === "institute") {
            output.textContent = "SR Institute of Management & TECHNOLOGY";
        }
        else if (id === "batch") {
            output.textContent = "2025-29";
        }
        else {
            output.textContent = "—";
        }

    });

}
