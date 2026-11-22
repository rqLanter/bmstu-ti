
"use strict";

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
