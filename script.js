const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// REACTION EXPLORER

const reactions = {

    hydrogenation: {

        number: "REACTION 01",

        title: "Hydrogenation",

        description:
            "Hydrogen is added across both carbon-carbon double bonds in limonene using a suitable catalyst. Complete hydrogenation converts the unsaturated hydrocarbon into a saturated product.",

        equation:
            "C₁₀H₁₆ + 2H₂ → C₁₀H₂₀",

        note:
            "Product: Fully hydrogenated limonene (p-menthane)."

    },


    halogenation: {

        number: "REACTION 02",

        title: "Halogenation",

        description:
            "Bromine can undergo electrophilic addition across the carbon-carbon double bonds of limonene. Addition at both double bonds can produce a tetrabromo derivative.",

        equation:
            "C₁₀H₁₆ + 2Br₂ → C₁₀H₁₆Br₄",

        note:
            "Product: A tetrabrominated derivative when both double bonds undergo addition."

    },


    epoxidation: {

        number: "REACTION 03",

        title: "Epoxidation",

        description:
            "One of the carbon-carbon double bonds in limonene can be converted into an epoxide ring using a suitable oxygen-transfer reagent.",

        equation:
            "Limonene + oxidant → Limonene epoxide",

        note:
            "Product: A limonene monoepoxide. The position of epoxidation depends on reaction conditions and selectivity."

    }

};


// GET REACTION ELEMENTS

const reactionButtons = document.querySelectorAll(".reaction-tab");

const reactionNumber = document.getElementById("reactionNumber");

const reactionTitle = document.getElementById("reactionTitle");

const reactionDescription = document.getElementById("reactionDescription");

const reactionEquation = document.getElementById("reactionEquation");

const reactionNote = document.getElementById("reactionNote");


// UPDATE REACTION DISPLAY

reactionButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedReaction = button.dataset.reaction;

        const data = reactions[selectedReaction];

        if (!data) return;

        // Update active button

        reactionButtons.forEach(tab => {

            tab.classList.remove("active");

        });

        button.classList.add("active");


        // Update displayed information

        reactionNumber.textContent = data.number;

        reactionTitle.textContent = data.title;

        reactionDescription.textContent = data.description;

        reactionEquation.textContent = data.equation;

        reactionNote.textContent = data.note;

    });

});


// CURRENT YEAR IN FOOTER (OPTIONAL)

console.log("Welcome to the Limonene Chemistry Project!");
