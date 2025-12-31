
document.addEventListener("DOMContentLoaded", function() {

    
    const data = JSON.parse(localStorage.getItem("careerData"));

    if(!data){
        
        alert("Please fill your personal details first!");
        window.location.href = "job.html";
        return;
    }

    
    let jobs = [];
    switch(data.course){
        case "CSE":
        case "IT":
            jobs = ["Software Developer", "Web Developer", "Full Stack Developer"];
            break;
        case "AIML":
        case "DS":
            jobs = ["Data Analyst", "Machine Learning Engineer", "Data Scientist"];
            break;
        case "Cyber":
            jobs = ["Cyber Security Analyst", "Network Security Engineer"];
            break;
        case "ECE":
        case "EEE":
            jobs = ["Electronics Engineer", "Embedded Systems Engineer"];
            break;
        case "Mech":
            jobs = ["Mechanical Design Engineer", "Production Engineer"];
            break;
        case "Civil":
            jobs = ["Civil Engineer", "Project Engineer"];
            break;
        case "Commerce":
            jobs = ["Accountant", "Business Analyst", "Finance Executive"];
            break;
        case "Arts":
            jobs = ["Content Writer", "Graphic Designer", "Digital Marketer"];
            break;
        default:
            jobs = ["Internship"];
    }

   
    let companies = [];
    if(data.experience === "fresher"){
        switch(data.course){
            case "CSE":
            case "IT":
                companies = ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture"];
                break;
            case "AIML":
            case "DS":
                companies = ["TCS", "Infosys", "Capgemini", "Cognizant"];
                break;
            case "Cyber":
                companies = ["Wipro", "Infosys", "HCL", "Tech Mahindra"];
                break;
            case "ECE":
            case "EEE":
                companies = ["L&T", "Siemens", "GE", "Bosch"];
                break;
            case "Mech":
            case "Civil":
                companies = ["L&T", "Tata Projects", "Adani Group"];
                break;
            case "Commerce":
            case "Arts":
                companies = ["Deloitte", "KPMG", "EY", "Accenture"];
                break;
            default:
                companies = ["Any Entry-Level Company"];
        }
    } else if(data.experience === "experience"){
        switch(data.course){
            case "CSE":
            case "IT":
            case "AIML":
            case "DS":
                companies = ["Google", "Microsoft", "Amazon", "Meta", "IBM"];
                break;
            case "Cyber":
                companies = ["Paladion", "McAfee", "Palo Alto Networks"];
                break;
            case "ECE":
            case "EEE":
                companies = ["Siemens", "Bosch", "ABB"];
                break;
            case "Mech":
            case "Civil":
                companies = ["L&T", "Tata Projects", "Reliance Infrastructure"];
                break;
            case "Commerce":
            case "Arts":
                companies = ["Deloitte", "EY", "Goldman Sachs", "JP Morgan"];
                break;
            default:
                companies = ["Any Company"];
        }
    }

   
    const jobSection = document.querySelector(".job-listings");

    jobSection.innerHTML = `
        <h2>Hello ${data.name},</h2>
        <p><strong>Recommended Jobs for you:</strong></p>
        <ul>
            ${jobs.map(j => `<li>${j}</li>`).join('')}
        </ul>
        <p><strong>Recommended Companies:</strong></p>
        <ul>
            ${companies.map(c => `<li>${c}</li>`).join('')}
        </ul>
    `;
});
