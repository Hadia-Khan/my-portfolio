
// 1. Theme Toggle

console.log("JavaScript is connected!");

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

});


// 2. Hamburger Menu

const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});


// 3. Get Modal Elements

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const closeButton = document.querySelector(".close-modal");



// 4. Get Additional Modal Elements

const modalFeatures = document.getElementById("modal-features");
const modalTechnologies = document.getElementById("modal-technologies");


// 5. Store Project Information

const projects = {

    1: {
        title: "Automatic Dustbin",

        description: "An embedded systems project that uses an Arduino and a sensor to detect nearby objects. When an object is detected, the system automatically opens the dustbin lid.",

        features: [
            "Detects nearby objects automatically",
            "Opens the lid without manual contact",
            "Demonstrates sensor-based automation"
        ],

        technologies: "Arduino, Electronics, Embedded Systems"
    },

    2: {
        title: "Transistor Alarm Security System",

        description: "An electronics project demonstrating the use of transistors and electronic components to develop a basic security alarm circuit.",

        features: [
            "Uses transistor-based switching",
            "Demonstrates basic circuit design",
            "Provides an introduction to alarm functionality"
        ],

        technologies: "Electronics, Transistors, Circuit Design"
    },

    3: {
        title: "Personal Portfolio Website",

        description: "A personal web development project designed to showcase technical skills, academic background and practical projects through a responsive and interactive website.",

        features: [
            "Responsive layout for different screen sizes",
            "Dark and light theme functionality",
            "Interactive hamburger navigation",
            "Project details displayed through popup windows"
        ],

        technologies: "HTML, CSS, JavaScript"
    }

};


// 6. Open Project Modal

const projectButtons = document.querySelectorAll(".view-project");

projectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectNumber = button.dataset.project;
        const selectedProject = projects[projectNumber];

        if (selectedProject) {

            modalTitle.textContent = selectedProject.title;
            modalDescription.textContent = selectedProject.description;
            modalTechnologies.textContent = selectedProject.technologies;

            modalFeatures.innerHTML = "";

            selectedProject.features.forEach(function(feature) {

                const li = document.createElement("li");
                li.textContent = feature;

                modalFeatures.appendChild(li);

            });

            modal.style.display = "flex";

        }

    });

});




// 6. Close Modal Using X Button

closeButton.addEventListener("click", function() {

    modal.style.display = "none";

});


// 7. Close Modal When Clicking Outside

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});

// Close mobile menu after clicking a navigation link

const navigationLinks = document.querySelectorAll("#nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});
