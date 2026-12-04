
"use strict";

const menu = {
    close() {
        header.classList.add("main-header_closed");
        menuButton.classList.add("menu-btn_closed");
        menuButtonText.textContent = "Открыть меню";
        menuButton.setAttribute("aria-expanded", "false");
    },

    open() {
        header.classList.remove("main-header_closed");
        menuButton.classList.remove("menu-btn_closed");
        menuButtonText.textContent = "Закрыть меню";
        menuButton.setAttribute("aria-expanded", "true");
    }
};


const skills = {
    data: [
        {
            name: "HTML",
            level: 40,
            icon: "html.svg"
        },
        {
            name: "CSS",
            level: 40,
            icon: "css.svg"
        },
        {
            name: "Python",
            level: 40,
            icon: "python.svg"
        },
        {
            name: "C++",
            level: 40,
            icon: "c++.svg"
        }
    ],

    lastSortBy: null,

    sortBy(key) {
        if (key === this.lastSortBy) {
            this.data.reverse();
            return;
        }

        if (key === "name") {
            this.data.sort((a, b) => a.name.localeCompare(b.name));
        } else if (key === "level") {
            this.data.sort((a, b) => a.level - b.level);
        } else {
            return;
        }

        this.lastSortBy = key;
    },

    generateList(parentElement) {
        this.data.forEach((skill) => {
            //  HTML
            const dt = document.createElement("dt");
            const dd = document.createElement("dd");
            const levelWrapper = document.createElement("div");
            const levelBar = document.createElement("div");

            
            dt.classList.add("skill-item");
            dt.textContent = skill.name;

            //добавляем иконку
            dt.style.backgroundImage = `url("img/${skill.icon}")`;

            //.
            levelWrapper.classList.add("skill-level");
            levelWrapper.setAttribute("role", "img");
            levelWrapper.setAttribute(
                "aria-label",
                `Уровень ${skill.name}: ${skill.level}%`
            );

            levelBar.textContent = `${skill.level}%`;
            levelBar.style.width = `${skill.level}%`;

            
            levelWrapper.append(levelBar);
            dd.append(levelWrapper);

            //добавляем навык на страницу
            parentElement.append(dt, dd);
        });
    }
};

const skillList = document.querySelector("dl.skill-list");
skills.generateList(skillList);

const skillsControls = document.querySelector(".skills-controls");
skillsControls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-sort]");
    if (!button) {
        return;
    }

    skills.sortBy(button.dataset.sort);
    skillList.replaceChildren();
    skills.generateList(skillList);
});

const header = document.querySelector(".main-header");
const menuButton = document.querySelector(".menu-btn");
const menuButtonText = menuButton.querySelector(".visually-hidden");

menu.close();


menuButton.addEventListener("click", () => {
    const isClosed = header.classList.contains("main-header_closed");

    if (isClosed) {
        menu.open();
    } else {
        menu.close();
    }
});
