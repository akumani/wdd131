const sampleListings = [
    {
        id: "sample-1",
        title: "Bright chamber and hall",
        region: "Greater Accra",
        town: "Accra",
        area: "Madina",
        rent: 1800,
        period: "Monthly",
        type: "chamber-hall",
        rooms: 2,
        description: "Airy living area with a private washroom and convenient access to local transport.",
        landlord: "Sample Landlord",
        phone: "024 000 0001",
        photoUrls: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"]
    },
    {
        id: "sample-2",
        title: "Cozy single room",
        region: "Greater Accra",
        town: "Accra",
        area: "Osu",
        rent: 1200,
        period: "Monthly",
        type: "single-room",
        rooms: 1,
        description: "Neat room in a convenient neighborhood, close to shops and everyday services.",
        landlord: "Sample Landlord",
        phone: "024 000 0002",
        photoUrls: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"]
    },
    {
        id: "sample-3",
        title: "Two-bedroom apartment",
        region: "Greater Accra",
        town: "Accra",
        area: "East Legon",
        rent: 4800,
        period: "Monthly",
        type: "apartment",
        rooms: 2,
        description: "Modern apartment with a fitted kitchen and a secure parking area.",
        landlord: "Sample Landlord",
        phone: "024 000 0003",
        photoUrls: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"]
    },
    {
        id: "sample-4",
        title: "Family home with garden",
        region: "Greater Accra",
        town: "Kasoa",
        area: "Kasoa",
        rent: 3500,
        period: "Monthly",
        type: "house",
        rooms: 3,
        description: "Three-bedroom home with outdoor space and a nearby public transport connection.",
        landlord: "Sample Landlord",
        phone: "024 000 0004",
        photoUrls: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80"]
    },
    {
        id: "sample-5",
        title: "Private room near the market",
        region: "Greater Accra",
        town: "Accra",
        area: "Madina",
        rent: 950,
        period: "Monthly",
        type: "single-room",
        rooms: 1,
        description: "Simple private room with easy access to local shops and the main road.",
        landlord: "Sample Landlord",
        phone: "024 000 0005",
        photoUrls: ["https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80"]
    },
    {
        id: "sample-6",
        title: "Spacious chamber and hall",
        region: "Greater Accra",
        town: "Accra",
        area: "East Legon",
        rent: 2600,
        period: "Monthly",
        type: "chamber-hall",
        rooms: 2,
        description: "A comfortable two-room layout with a private kitchen and outdoor sitting area.",
        landlord: "Sample Landlord",
        phone: "024 000 0006",
        photoUrls: ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80"]
    }
];

const userListingsKey = "agentconnect-user-listings";
const propertyTypes = {
    "single-room": "Single room",
    "chamber-hall": "Chamber and hall",
    apartment: "Apartment",
    house: "House"
};

function getUserListings() {
    try {
        const storedListings = JSON.parse(localStorage.getItem(userListingsKey) || "[]");
        return Array.isArray(storedListings) ? storedListings : [];
    } catch (error) {
        console.error("Could not read saved sample listings.", error);
        return [];
    }
}

function getAllListings() {
    return [...getUserListings(), ...sampleListings];
}

function makeTextElement(tagName, text, className) {
    const element = document.createElement(tagName);
    element.textContent = text;
    if (className) {
        element.className = className;
    }
    return element;
}

function createListingCard(listing) {
    const card = document.createElement("article");
    card.className = "listing-card";
    const photo = document.createElement("img");
    photo.src = listing.photoUrls && listing.photoUrls[0]
        ? listing.photoUrls[0]
        : "../images/place-medium-optimized.webp";
    photo.alt = `${listing.title} in ${listing.area}, ${listing.town}`;
    photo.loading = "lazy";
    photo.decoding = "async";
    card.appendChild(photo);

    const body = document.createElement("div");
    body.className = "listing-card-body";
    body.appendChild(makeTextElement("h3", listing.title));
    body.appendChild(makeTextElement("p", `${listing.area}, ${listing.town}, ${listing.region}`, "listing-location"));
    body.appendChild(makeTextElement("p", `GH₵ ${Number(listing.rent).toLocaleString()} `, "listing-price"));
    const price = body.lastElementChild;
    price.appendChild(makeTextElement("span", `/ ${listing.period || "Monthly"}`));

    const facts = document.createElement("div");
    facts.className = "listing-facts";
    facts.append(
        makeTextElement("span", propertyTypes[listing.type] || listing.type),
        makeTextElement("span", `${listing.rooms} ${Number(listing.rooms) === 1 ? "room" : "rooms"}`)
    );
    body.appendChild(facts);
    body.appendChild(makeTextElement("p", listing.description, "listing-description"));

    const contact = document.createElement("p");
    contact.className = "listing-contact";
    contact.appendChild(document.createTextNode("Contact: "));
    const phoneLink = document.createElement("a");
    phoneLink.href = `tel:${String(listing.phone).replace(/[^\d+]/g, "")}`;
    phoneLink.textContent = `${listing.landlord} · ${listing.phone}`;
    contact.appendChild(phoneLink);
    body.appendChild(contact);
    card.appendChild(body);
    return card;
}

function renderListings(container, listings) {
    if (!container) {
        return;
    }
    container.replaceChildren(...listings.map(createListingCard));
}

function setupNavigation() {
    const button = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-nav");
    if (!button || !navigation) {
        return;
    }
    button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        button.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
        button.querySelector("span").textContent = expanded ? "☰" : "×";
        navigation.classList.toggle("is-open", !expanded);
    });
}

function setupFeaturedListings() {
    const container = document.querySelector("#featured-listings");
    if (container) {
        renderListings(container, getAllListings().slice(0, 3));
    }
}

function setupListingsPage() {
    const grid = document.querySelector("#all-listings");
    const form = document.querySelector("#listing-filters");
    if (!grid || !form) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    for (const fieldName of ["location", "type", "maxRent"]) {
        const field = form.elements.namedItem(fieldName);
        if (field && params.has(fieldName)) {
            field.value = params.get(fieldName);
        }
    }

    const count = document.querySelector("#listing-count");
    const emptyMessage = document.querySelector("#empty-listings");

    function applyFilters() {
        const location = form.elements.namedItem("location").value.trim().toLowerCase();
        const type = form.elements.namedItem("type").value;
        const maxRent = Number(form.elements.namedItem("maxRent").value);
        const filtered = getAllListings().filter((listing) => {
            const matchesLocation = !location
                || `${listing.area} ${listing.town} ${listing.region}`.toLowerCase().includes(location);
            const matchesType = !type || listing.type === type;
            const matchesRent = !maxRent || Number(listing.rent) <= maxRent;
            return matchesLocation && matchesType && matchesRent;
        });
        renderListings(grid, filtered);
        count.textContent = `${filtered.length} ${filtered.length === 1 ? "home" : "homes"} found`;
        emptyMessage.hidden = filtered.length !== 0;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        applyFilters();
    });
    document.querySelector("#clear-filters").addEventListener("click", () => {
        form.reset();
        applyFilters();
    });
    applyFilters();
}

function readImageAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener("load", () => {
            if (typeof reader.result === "string") {
                resolve(reader.result);
            } else {
                reject(new Error(`Could not read ${file.name} as an image.`));
            }
        });
        reader.addEventListener("error", () => reject(new Error(`Could not read ${file.name}.`)));
        reader.readAsDataURL(file);
    });
}

function setupPropertyForm() {
    const form = document.querySelector("#property-form");
    if (!form) {
        return;
    }
    const filesInput = document.querySelector("#property-photos");
    const preview = document.querySelector("#photo-preview");
    const message = document.querySelector("#property-message");

    filesInput.addEventListener("change", () => {
        preview.replaceChildren();
        const files = Array.from(filesInput.files || []);
        if (files.length > 3) {
            filesInput.setCustomValidity("Choose no more than three photographs.");
            filesInput.reportValidity();
            return;
        }
        filesInput.setCustomValidity("");
        for (const file of files) {
            if (!file.type.startsWith("image/")) {
                filesInput.setCustomValidity("Choose image files only.");
                filesInput.reportValidity();
                return;
            }
            if (file.size > 512 * 1024) {
                filesInput.setCustomValidity("Each photograph must be 500 KB or smaller.");
                filesInput.reportValidity();
                return;
            }
            const image = document.createElement("img");
            image.src = URL.createObjectURL(file);
            image.alt = `Preview of ${file.name}`;
            image.loading = "lazy";
            image.decoding = "async";
            preview.appendChild(image);
        }
        if (files.reduce((total, file) => total + file.size, 0) > 1024 * 1024) {
            filesInput.setCustomValidity("The combined photograph size must be 1 MB or smaller.");
            filesInput.reportValidity();
        }
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        message.textContent = "";
        message.className = "form-message";
        const files = Array.from(filesInput.files || []);
        if (!files.length || files.length > 3) {
            message.textContent = "Choose between one and three property photographs.";
            message.classList.add("is-error");
            return;
        }
        if (files.some((file) => !file.type.startsWith("image/") || file.size > 512 * 1024)) {
            message.textContent = "Use image files no larger than 500 KB each.";
            message.classList.add("is-error");
            return;
        }
        if (files.reduce((total, file) => total + file.size, 0) > 1024 * 1024) {
            message.textContent = "The combined photograph size must be 1 MB or smaller.";
            message.classList.add("is-error");
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        try {
            const formData = new FormData(form);
            const photos = await Promise.all(files.map(readImageAsDataUrl));
            const userListing = {
                id: `user-${Date.now()}`,
                title: formData.get("title").trim(),
                region: formData.get("region").trim(),
                town: formData.get("town").trim(),
                area: formData.get("area").trim(),
                rent: Number(formData.get("rent")),
                period: formData.get("period"),
                type: formData.get("type"),
                rooms: Number(formData.get("rooms")),
                description: formData.get("description").trim(),
                landlord: formData.get("landlord").trim(),
                phone: formData.get("phone").trim(),
                photoUrls: photos
            };
            const existing = getUserListings();
            localStorage.setItem(userListingsKey, JSON.stringify([userListing, ...existing]));
            form.reset();
            preview.replaceChildren();
            message.textContent = "Your sample listing was saved in this browser. You can view it on the Find a home page.";
            message.classList.add("is-success");
        } catch (error) {
            console.error("Could not save the sample property listing.", error);
            message.textContent = "The listing could not be saved in this browser. Try smaller photographs or clear some browser storage.";
            message.classList.add("is-error");
        } finally {
            submitButton.disabled = false;
        }
    });
}

function setupAgreementForm() {
    const form = document.querySelector("#agreement-form");
    if (!form) {
        return;
    }
    const output = document.querySelector("#agreement-output");
    const message = document.querySelector("#agreement-message");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const values = new FormData(form);
        for (const field of ["address", "rent", "period", "duration", "startDate", "rules", "tenant", "landlord", "tenantDate", "landlordDate"]) {
            const targets = output.querySelectorAll(`[data-agreement="${field}"]`);
            const value = field === "rent"
                ? `GH₵ ${Number(values.get(field)).toLocaleString()}`
                : values.get(field);
            targets.forEach((target) => {
                target.textContent = value;
            });
        }
        output.hidden = false;
        message.textContent = "Draft created. Review every detail with the other party before printing.";
        message.className = "form-message is-success";
        output.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.querySelector("#print-agreement").addEventListener("click", () => window.print());
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});
setupNavigation();
setupFeaturedListings();
setupListingsPage();
setupPropertyForm();
setupAgreementForm();
