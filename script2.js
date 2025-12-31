const form = document.getElementById("personalForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    
    const name = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const mobile = document.getElementById("mobile").value;
    const degree = document.getElementById("degree").value;
    const course = document.getElementById("course").value;
    const experience = document.querySelector('input[name="exp"]:checked').value;
    const years = document.getElementById("years").value;

    
    if(experience === "experience" && years === "") {
        alert("Please select your years of experience");
        return;
    }

    const careerData = {
        name,
        email,
        mobile,
        degree,
        course,
        experience,
        years: experience === "experience" ? years : "Fresher"
    };

    
    localStorage.setItem("careerData", JSON.stringify(careerData));

    
    window.location.href = "companies.html";
});


const experienceRadios = document.querySelectorAll('input[name="exp"]');
const yearsBox = document.getElementById("experienceBox");

experienceRadios.forEach(radio => {
    radio.addEventListener("change", () => {
        if (radio.value === "experience") {
            yearsBox.style.display = "block";
            document.getElementById("years").setAttribute("required", "required");
        } else {
            yearsBox.style.display = "none";
            document.getElementById("years").removeAttribute("required");
        }
    });
});
