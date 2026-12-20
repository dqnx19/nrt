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
import * as Text from "https://web-ui.nether.click/components/js/Text.js"
import * as Button from "https://web-ui.nether.click/components/js/Button.js"
import * as Popup from "https://web-ui.nether.click/components/js/Popup.js"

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
Text.useStyles();
Button.useStyles();
Popup.useStyles();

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

async function showAccount() {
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
    });

    const style = document.createElement("style");
    style.textContent = `
            form {
                display: flex;
                flex-direction: column;
                background-color: #0c0000;
                padding: 10px;
            }

            input {
                background-color: #444444;
            }
        `
    document.head.appendChild(style);

    const getStatus = async () => {
        const response = await fetch("/api/status", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                token: localStorage.getItem("token")
            })
        }).then(data => data.json())

        console.log(response)
        return response;
    };

    const status = await getStatus();

    if (!status.validSession) {
        Text.create({
            parent: "main",
            objects: [
                {
                    type: "paragraph",
                    text: "No user signed in"
                }
            ]
        });



        const signInForm = document.createElement("form");
        document.querySelector("main").appendChild(signInForm);

        const signInUsername = document.createElement("input");
        signInUsername.placeholder = "Username (Sign in)";
        signInForm.appendChild(signInUsername);

        const signInPassword = document.createElement("input");
        signInPassword.placeholder = "Password (Sign in)";
        signInForm.appendChild(signInPassword);


        const signUpForm = document.createElement("form");
        document.querySelector("main").appendChild(signUpForm);

        const signUpUsername = document.createElement("input");
        signUpUsername.placeholder = "Username (Sign up)";
        signUpForm.appendChild(signUpUsername);

        const signUpPassword = document.createElement("input");
        signUpPassword.placeholder = "Password (Sign up)";
        signUpForm.appendChild(signUpPassword);

        Button.create({
            text: "Sign in",
            parent: "main",
            onclick: async () => {
                const response = await fetch("/api/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: signInUsername.value,
                        password: signInPassword.value
                    })
                })

                const data = await response.json();
                localStorage.setItem("token", data.key);

                showAccount();
            }
        })

        Button.create({
            text: "Sign up",
            parent: "main",
            onclick: async () => {
                const response = await fetch("/api/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: signUpUsername.value,
                        password: signUpPassword.value
                    })
                })

                showAccount()
            }
        })
    }

    if (status.validSession) {
        const ticketForm = document.createElement("form");
        document.querySelector("main").appendChild(ticketForm);

        const zonesInput = document.createElement("input");
        zonesInput.placeholder = "zones";
        ticketForm.appendChild(zonesInput);

        const zoneMarkedInput = document.createElement("input");
        zoneMarkedInput.placeholder = "Zone marked";
        ticketForm.append(zoneMarkedInput);

        const dateMarkedInput = document.createElement("input");
        dateMarkedInput.placeholder = "Date marked";
        ticketForm.append(dateMarkedInput);

        const timeMarkedInput = document.createElement("input");
        timeMarkedInput.placeholder = "Time marked";
        ticketForm.append(timeMarkedInput);

        Button.create({
            text: "Buy ticket",
            parent: "main",
            onclick: async () => {
                await fetch("/api/buy-ticket", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token: localStorage.getItem("token"),
                        zones: zonesInput.value,
                        zone_marked: zoneMarkedInput.value,
                        date_marked: dateMarkedInput.value,
                        time_marked: timeMarkedInput.value
                    })
                })
                showAccount();
            }
        })

        const ticketsTable = document.createElement("table");
        document.querySelector("main").appendChild(ticketsTable);

        const tickets = await fetch("/api/get-tickets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                token: localStorage.getItem("token")
            })
        }).then(data => data.json());

        tickets.forEach(ticket => {
            const tableRow = document.createElement("tr");
            ticketsTable.appendChild(tableRow);

            tableRow.innerHTML = `
            <td>${ticket.zones} zone(s)</td>
            <td>${ticket.zone_marked} zone marked<td>
            <td>${ticket.date_marked} date marked<td>
            <td>${ticket.time_marked} time marked<td>
        `
        });

        Button.create({
            text: "Log out",
            parent: "main",
            onclick: async () => {
                const response = await fetch("/api/logout", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token: localStorage.getItem("token")
                    })
                });

                showAccount();
            }
        });
    }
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