const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

async function getContent() {
    try {
        const response = await fetch('/data/content.json');
        if (!response.ok) throw new Error('Failed to fetch JSON');
        return await response.json();
    } 
    catch (error) {
        console.error("Error retrieving JSON:", error);
    }
}

async function displayAboutContent() {
    const data = await getContent();
    if (!data || !data.about) return;

    const about = data.about;
    const titleEl = document.getElementById("about-title");
    const teamContainer = document.getElementById("team-members");

    if (!titleEl || !teamContainer) return;

    titleEl.textContent = about.title;
    teamContainer.innerHTML = "";

    about.members.forEach(member => {
        const card = document.createElement("article");
        card.classList.add("card", "col");

        card.innerHTML = `
            <h2>${member.name}</h2>
            <strong>${member.role}</strong>
            <p>${member.bio}</p>
        `;

        teamContainer.appendChild(card);
    });
}

async function displayClimateContent() {
    const data = await getContent();
    if (!data || !data.climate) return;

    const climate = data.climate;
    const titleEl = document.getElementById("climate-title");
    const imageEl = document.getElementById("climate-hero");
    const sectionContainer = document.getElementById("climate-sections");

    if (!titleEl || !imageEl || !sectionContainer) return;

    titleEl.textContent = climate.title;
    imageEl.src = climate.image; 

    sectionContainer.innerHTML = "";

    climate.sections.forEach(section => {
        const block = document.createElement("article");
        block.classList.add("card", "col");

        block.innerHTML = `
            <h2>${section.heading}</h2>
            <p>${section.content}</p> <!-- FIXED -->
        `;

        sectionContainer.appendChild(block);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("team-members")) {
        displayAboutContent();
    }
    if (document.getElementById("climate-sections")) {
        displayClimateContent();
    }
});
