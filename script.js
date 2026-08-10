function toggleMenu() {

    const nav = document.getElementById("nav");

    nav.classList.toggle("active");

}


/* =========================================
   SKILLS DATA
========================================= */

const skillsData = {

    java: {

        title: "JAVA",

        icon: "☕",

        text:
            "I enjoy using Java to build reliable backend systems and turn complex logic into clean, practical solutions. It helps me write code that is scalable, maintainable and ready for real-world challenges."

    },


    spring: {

        title: "SPRING BOOT",

        icon: "◒",

        text:
            "Spring Boot lets me build powerful backend applications and REST APIs with clean architecture. I enjoy turning business requirements into practical and maintainable services."

    },


    react: {

        title: "REACT",

        icon: "⚛",

        text:
            "I use React to create interactive interfaces that feel smooth and intuitive. I enjoy transforming ideas into clean, responsive experiences for users."

    },


    javascript: {

        title: "JAVASCRIPT",

        icon: "JS",

        text:
            "JavaScript brings my interfaces to life. I enjoy using it to create interactive experiences and connect frontend applications with real-world functionality."

    },


    html: {

        title: "HTML",

        icon: "5",

        text:
            "HTML gives structure to every web experience I build. I focus on creating clean, meaningful and well-organized foundations for modern websites."

    },


    css: {

        title: "CSS",

        icon: "3",

        text:
            "CSS is where I turn structure into visual experiences. I enjoy creating responsive layouts, smooth interactions and polished interfaces."

    },


    sql: {

        title: "SQL",

        icon: "◉",

        text:
            "I enjoy working with data and SQL helps me transform raw information into meaningful results. From queries to analysis, I focus on finding useful insights."

    },


    mongodb: {

        title: "MONGODB",

        icon: "◆",

        text:
            "MongoDB gives me the flexibility to work with modern application data. I use it to build practical applications with flexible and scalable data storage."

    },


    python: {

        title: "PYTHON",

        icon: "🐍",

        text:
            "Python is one of my favourite tools for data, automation and intelligent applications. I enjoy using its simplicity to turn ideas into working solutions."

    },


    powerbi: {

        title: "POWER BI",

        icon: "▮",

        text:
            "I enjoy transforming raw data into meaningful visual stories. Power BI helps me create dashboards that make complex information easier to understand and act upon."

    },


    github: {

        title: "GIT & GITHUB",

        icon: "●",

        text:
            "I use Git and GitHub to manage my projects, track development progress and keep my code organised. They are an important part of my development workflow."

    },


    api: {

        title: "REST API",

        icon: "☁",

        text:
            "I enjoy connecting different parts of an application through clean REST APIs. APIs allow my frontend, backend and data layers to work together seamlessly."

    }

};


/* =========================================
   SHOW SELECTED SKILL
========================================= */

function showSkill(skill, button) {

    const data = skillsData[skill];

    if (!data) return;


    /* Change title */

    document.getElementById(
        "detailTitle"
    ).textContent = data.title;


    /* Change description */

    document.getElementById(
        "detailText"
    ).textContent = data.text;


    /* Change icon */

    document.getElementById(
        "detailIcon"
    ).textContent = data.icon;


    /* Remove active class */

    document.querySelectorAll(
        ".skill-key"
    ).forEach(key => {

        key.classList.remove("active");

    });


    /* Add active class */

    button.classList.add("active");


    /* Small animation */

    const detail =
        document.querySelector(
            ".skill-detail"
        );


    detail.style.animation =
        "none";


    void detail.offsetWidth;


    detail.style.animation =
        "skillDetailIn .45s ease";
}


/* =========================================
   CUSTOM MOUSE CURSOR
========================================= */

const customCursor =
    document.querySelector(".custom-cursor");

const cursorDot =
    document.querySelector(".cursor-dot");


document.addEventListener("mousemove", (e) => {

    customCursor.style.left =
        e.clientX + "px";

    customCursor.style.top =
        e.clientY + "px";


    cursorDot.style.left =
        e.clientX + "px";

    cursorDot.style.top =
        e.clientY + "px";

});


/* Cursor grows when hovering clickable elements */

const clickableElements =
    document.querySelectorAll(
        "a, button, input, textarea, .skill-key"
    );


clickableElements.forEach(element => {

    element.addEventListener(
        "mouseenter",
        () => {

            customCursor.classList.add(
                "cursor-hover"
            );

        }
    );


    element.addEventListener(
        "mouseleave",
        () => {

            customCursor.classList.remove(
                "cursor-hover"
            );

        }
    );

});