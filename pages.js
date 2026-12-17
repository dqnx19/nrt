import * as vorxel from "https://vorxel.nether.click/vorxel/vorxel.js";

import * as App from "https://web-ui.nether.click/components/js/App.js";
import * as Heading from "https://web-ui.nether.click/components/js/Heading.js";
import * as Cards from "https://web-ui.nether.click/components/js/Cards.js";
import * as Tabs from "https://web-ui.nether.click/components/js/Tabs.js";
import * as DetailsPanel from "https://web-ui.nether.click/components/js/DetailsPanel.js";
import * as Header from "https://web-ui.nether.click/components/js/Header.js";
import * as Main from "https://web-ui.nether.click/components/js/Main.js";
import * as Footer from "https://web-ui.nether.click/components/js/Footer.js";
import * as TrainFormation from "https://web-ui.nether.click/components/js/TrainFormation.js";
import * as Table from "https://web-ui.nether.click/components/js/Table.js";


App.useStyles();
Heading.useStyles();
Cards.useStyles();
Tabs.useStyles();
DetailsPanel.useStyles();
Header.useStyles();
Main.useStyles();
Footer.useStyles();
TrainFormation.useStyles();
Table.useStyles();

vorxel.setFavicon({ url: "img/icons/favicon.svg" });

const pages = await fetch("json/pages.json").then(data => data.json());

App.create({
    lang: "en",
    theme: "dark",
    font: "fredoka"
})

Header.create({
    logo: "img/icons/logo.svg"
});
Main.create();
Footer.create({
    screens: [
        { image: "img/icons/logo.svg", onclick: () => showHome() },
        { image: "img/links-icons/account.svg", onclick: () => showAccount() },
        { image: "img/links-icons/connection-types.svg", onclick: () => showConnectionTypes() },
        { image: "img/links-icons/vehicles.svg", onclick: () => showVehicles() },
        { image: "img/links-icons/services.svg", onclick: () => showServices() },
        { image: "img/links-icons/fare.svg", onclick: () => showFare() },
        { image: "img/links-icons/about.svg", onclick: () => showAbout() },
        { image: "img/links-icons/help.svg", onclick: () => showHelp() }
    ]
});

import { setAppDrawerContent } from "https://nether.click/js/import-app-drawer.js"
setAppDrawerContent();

window.showHome = showHome;
window.showAccount = showAccount;
window.showConnectionTypes = showConnectionTypes;
window.showVehicles = showVehicles;
window.showServices = showServices;
window.showFare = showFare;
window.showAbout = showAbout;
window.showHelp = showHelp;

async function showHome() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    });

    Heading.create({
        level: 1,
        parent: "main",
        content: "Welcome to NRT!"
    })

    Cards.create({
        parent: "main",
        id: "links",
        cards: []
    })

    pages.forEach(element => {
        Cards.addCard({
            onclick: element.func,
            image: `img/links-icons/${element.techname}.svg`,
            heading: element.name,
            parent: "links"
        })
    });
}

function showAccount() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Account - Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Heading.create({
        level: 1,
        parent: "main",
        content: "Account"
    })
}

async function showConnectionTypes() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Connection Types - Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Heading.create({
        level: 1,
        parent: "main",
        content: "Connection Types"
    });

    Tabs.create({
        parent: "main",
        id: "connection-types",
        tabs: []
    });

    const db = await fetch("json/connection-types.json").then(r => r.json());

    db.forEach(element => {
        const tab = `.tabs .contents .content[data-id="${element.techname}"]`;

        Tabs.addTab({
            id: element.techname,
            title: element.name,
            parent: "connection-types",
            innerHTML: ""
        });

        DetailsPanel.create({
            parent: tab,
            details: [
                {
                    image: "img/connection-icons/stops-at.svg",
                    text: element.stops_at
                },
                {
                    image: "img/connection-icons/route-type.svg",
                    text: element.route_type
                },
                {
                    image: "img/connection-icons/frequency.svg",
                    text: element.frequency
                }
            ]
        });
    });
}

async function showVehicles() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Vehicles - Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    const db = await fetch("json/vehicles.json").then(r => r.json());
    const services = await fetch("json/services.json").then(r => r.json());

    Heading.create({
        level: 1,
        parent: "main",
        content: "Vehicles"
    });

    Tabs.create({
        id: "vehicles",
        parent: "main",
        tabs: []
    });

    db.forEach(element => {
        const tab = `.tabs .contents .content[data-id="${element.techname}"]`;

        Tabs.addTab({
            id: element.techname,
            title: element.name,
            parent: "vehicles",
            innerHTML: ``
        });

        DetailsPanel.create({
            parent: tab,
            details: [
                {
                    image: "img/vehicles-icons/vehicle-class.svg",
                    text: element.vehicles_class
                },
                {
                    image: "img/vehicles-icons/maximum-speed.svg",
                    text: element.maximum_speed
                }
            ]
        });

        DetailsPanel.create({
            id: `${element.techname}-services`,
            parent: tab
        });

        element.services.forEach(service => {
            const serviceData = services.find(s => s.techname === service);

            DetailsPanel.addDetail({
                parent: `${element.techname}-services`,
                image: `img/services/${service}.svg`,
                text: serviceData ? serviceData.name : service
            })
        })

        const formationDiv = document.createElement("div");
        formationDiv.className = "formation"
        document.querySelector(`.content[data-id=${element.techname}]`).appendChild(formationDiv)

        element.formation.forEach(unit => {
            const div = document.createElement("div");
            div.className = unit.type
            div.textContent = unit.text
            formationDiv.appendChild(div)
        })
    })
}

async function showServices() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Services - Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    const services = await fetch("json/services.json").then(r => r.json());

    Heading.create({
        parent: "main",
        level: 1,
        content: "Services"
    });

    Tabs.create({
        parent: "main",
        id: "services",
        tabs: []
    });

    services.forEach(service => {
        Tabs.addTab({
            id: service.techname,
            title: service.name,
            image: `img/services/${service.techname}.svg`,
            parent: "services",
            innerHTML: ""
        })

        const list = document.createElement("ul");

        service.description.forEach(element => {
            const list_item = document.createElement("li")
            list_item.innerText = element
            list.appendChild(list_item)
        })

        const tab = document.querySelector(`.tabs .contents .content[data-id=${service.techname}]`);
        tab.appendChild(list);
    });
}

async function showFare() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Fare - Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Heading.create({
        level: 1,
        parent: "main",
        content: "Fare"
    });

    Tabs.create({
        parent: "main",
        id: "fare",
        tabs: [
            {
                id: "tickets",
                title: "Tickets",
                innerHTML: `
                    <table>
                        <thead>
                            <tr>
                                <th>Zones / Time Validity</th>
                                <th>Full 2nd class</th>
                                <th>Full 1st class</th>
                                <th>Discounted 2nd class</th>
                                <th>Discounted 1st class</th>
                            </tr>
                        </thead>
                        <tbody>
                        </tbody>
                    </table>
                `
            },
            {
                id: "tickets_types",
                title: "Tickets Types",
                innerHTML: `
                    <table>
                        <thead>
                            <tr>
                                <th>Passenger</th>
                                <th>Ticket Type</th>
                                <th>Note</th>
                            </tr>
                        </thead>
                        <tbody>
                        </tbody>
                    </table>
                `
            }
        ]
    });

    const prices = document.querySelector("[data-id=tickets] table tbody");

    for (let row = 1; row < 16; row++) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${row} zones / ${(row * 0.5).toFixed(1)} h</td>
            <td>${(row * 0.1).toFixed(2)}€</td>
            <td>${(row * 0.3).toFixed(2)}€</td>
            <td>${(row * 0.05).toFixed(2)}€</td>
            <td>${(row * 0.15).toFixed(2)}€</td>
        `;
        prices.appendChild(tr);
    }

    const all_zones = document.createElement("tr");
    all_zones.innerHTML = `
        <td>All zones / 24 h</td>
        <td>2,00€</td>
        <td>6,00€</td>
        <td>1,00€</td>
        <td>3,00€</td>
    `;
    prices.appendChild(all_zones)

    const db = await fetch("json/fare.json").then(r => r.json());

    const types = document.querySelector("[data-id=tickets_types] table tbody");
    db.tickets_types.forEach(element => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${element.passenger}</td>
            <td>${element.type}</td>
            <td>${element.note}</td>
        `;

        types.appendChild(tr)
    });
}

async function showAbout() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "About - Nether Republic Transport" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Heading.create({
        level: 1,
        parent: "main",
        content: "About"
    });

    tabs.create({
        id: "about",
        parent: "main",
        tabs: [
            {
                id: "what_is_nether_republic_transport",
                title: "What is Nether Republic Transport",
                innerHTML: `
                    <ul></ul>
                `
            },
            {
                id: "build_on",
                title: "Build On",
                innerHTML: `
                    <ul></ul>
                `
            },
            {
                id: "history",
                title: "History",
                innerHTML: `
                    <div class="timeline"></div>
                `
            }
        ]
    });

    const db = await fetch("json/about.json").then(r => r.json());

    const what_is = document.querySelector("#what_is_nether_republic_transport ul");
    const build_on = document.querySelector("#build_on ul");

    what_is.innerHTML = db.what_is_nrt.data.map(element => `
        <li>${element}</li>
    `).join("")

    build_on.innerHTML = db.build_on.data.map(element => `
        <li>${element}</li>
    `).join("")

    timeline.create({
        parent: "#history",
        id: "timeline"
    });

    db.history.forEach(event => {
        timeline.addEvent({
            parent: "#timeline",
            date: event.date,
            description: event.description
        })
    });
}

async function showHelp() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Help - Nether Republic Transport" });
    vorxel.setHTML({ selector: "main", content: "" });

    const help = await fetch("json/help.json").then(r => r.json());

    Heading.create({
        level: 1,
        parent: "main",
        content: "Help"
    });

    Tabs.create({
        id: "help",
        parent: "main",
        tabs: []
    });
    

    for (const helpPage of help) {
        const file = await fetch(`help/${helpPage.techname}.md`).then(r => r.text());
        const html = App.parseMarkdown({ input: file });

        Tabs.addTab({
            id: helpPage.techname,
            title: helpPage.name,
            parent: "help",
            innerHTML: html
        });
    };
}

showHome();
