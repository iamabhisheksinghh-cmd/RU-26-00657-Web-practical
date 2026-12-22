const profileStatus = document.querySelector("#data-status");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");

function setProfileText(selector, value) {
  document.querySelectorAll(`[data-profile="${selector}"]`).forEach((element) => {
    element.textContent = value;
  });
}

function renderEducation(education) {
  const educationList = document.querySelector("#education-list");
  educationList.replaceChildren();

  education.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `education-card${item.current ? " current" : ""}`;

    const level = document.createElement("span");
    level.className = "education-year";
    level.textContent = item.level;

    const number = document.createElement("span");
    number.className = "education-mark";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = item.title;

    const institution = document.createElement("p");
    institution.textContent = item.institution;

    const status = document.createElement("span");
    status.className = "education-status";
    if (item.current) {
      const indicator = document.createElement("span");
      indicator.setAttribute("aria-hidden", "true");
      status.append(indicator);
    }
    status.append(document.createTextNode(item.current ? "CURRENTLY PURSUING" : "COMPLETED"));

    card.append(level, number, title, institution, status);
    educationList.append(card);
  });
}

function renderSkills(groups) {
  const skillsList = document.querySelector("#skills-list");
  skillsList.replaceChildren();

  groups.forEach((group, index) => {
    const card = document.createElement("article");
    card.className = "skill-group";

    const label = document.createElement("span");
    label.className = "skill-group-index";
    label.textContent = `${String(index + 1).padStart(2, "0")} / ${group.category}`;

    const title = document.createElement("h3");
    title.textContent = group.title;

    const tags = document.createElement("div");
    tags.className = "skill-tags";
    group.items.forEach((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      tags.append(tag);
    });

    card.append(label, title, tags);
    skillsList.append(card);
  });
}

function renderProjects(projects) {
  const projectsList = document.querySelector("#projects-list");
  projectsList.replaceChildren();

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = `PROJECT ${String(index + 1).padStart(2, "0")}`;

    const icon = document.createElement("span");
    icon.className = "project-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = project.icon;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      tags.append(tag);
    });

    card.append(number, icon, title, description, tags);
    projectsList.append(card);
  });
}

function renderContact(email) {
  const emailLink = document.querySelector("#contact-email");
  const contactNote = document.querySelector("#contact-note");

  if (!email) {
    emailLink.hidden = true;
    emailLink.removeAttribute("href");
    return;
  }

  emailLink.href = `mailto:${email}`;
  emailLink.textContent = email;
  emailLink.hidden = false;
  contactNote.hidden = true;
}

async function loadProfile() {
  try {
    const response = await fetch("./student.json");
    if (!response.ok) {
      throw new Error(`Could not load student.json (HTTP ${response.status}).`);
    }

    const student = await response.json();
    const requiredFields = ["name", "headline", "program", "university", "about"];
    if (requiredFields.some((field) => typeof student[field] !== "string" || !student[field])) {
      throw new Error("student.json is missing one or more required profile fields.");
    }

    setProfileText("name", student.name);
    setProfileText("headline", student.headline);
    setProfileText("program", student.program);
    setProfileText("university", student.university);
    setProfileText("about", student.about);
    renderEducation(student.education);
    renderSkills(student.skills);
    renderProjects(student.projects);
    renderContact(student.email);

    profileStatus.textContent = "Profile loaded from student.json";
    profileStatus.classList.remove("is-error");
  } catch (error) {
    profileStatus.textContent = `${error.message} Use a local web server to load portfolio data.`;
    profileStatus.classList.add("is-error");
    console.error("Portfolio data could not be loaded:", error);
  }
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

currentYear.textContent = String(new Date().getFullYear());
loadProfile();
