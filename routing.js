
/* BC TECH STAFFING
   Email Routing & Form Processing
   =============================== */

const BC_ROUTING = {

    brownsville: {
        sales: "sales2@bctechstaffing.com",
        recruiting: "customerservice@bctechstaffing.com"
    },

    national: {
        sales: "a-sales@bctechstaffing.com",
        recruiting: "sa-accountmanager@bctechstaffing.com"
    },

    headquarters: {
        latitude: 25.9500,
        longitude: -97.4800
    },

    radius: 75
};


/* CALCULATE DISTANCE IN MILES */

function calculateDistance(lat1, lon1, lat2, lon2) {

    const earthRadius = 3958.8;

    const radians = degrees =>
        degrees * Math.PI / 180;

    const dLat = radians(lat2 - lat1);
    const dLon = radians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(radians(lat1)) *
        Math.cos(radians(lat2)) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return earthRadius * c;
}


/* ZIP CODE LOOKUP */

async function getZipCoordinates(zip) {

    if (!/^\d{5}$/.test(zip)) {
        throw new Error(
            "Please enter a valid five-digit ZIP code."
        );
    }

    const response = await fetch(
        "https://api.zippopotam.us/us/" + zip
    );

    if (!response.ok) {
        throw new Error(
            "Unable to verify this ZIP code."
        );
    }

    const data = await response.json();

    if (!data.places || !data.places.length) {
        throw new Error(
            "Location information is unavailable."
        );
    }

    const place = data.places[0];

    return {
        city: place["place name"],
        state: place["state abbreviation"],
        latitude: Number(place.latitude),
        longitude: Number(place.longitude)
    };
}


/* DETERMINE SERVICE TERRITORY */

async function determineTerritory(zip) {

    const location =
        await getZipCoordinates(zip);

    const distance = calculateDistance(

        BC_ROUTING.headquarters.latitude,
        BC_ROUTING.headquarters.longitude,

        location.latitude,
        location.longitude
    );

    if (!Number.isFinite(distance)) {
        throw new Error(
            "Unable to calculate service territory."
        );
    }

    return {

        territory:
            distance <= BC_ROUTING.radius
                ? "brownsville"
                : "national",

        distance: distance,

        city: location.city,

        state: location.state
    };
}


/* SELECT THE CORRECT DEPARTMENT */

function determineDepartment(inquiry) {

    const type =
        String(inquiry || "")
        .trim()
        .toLowerCase();

    const recruitingTypes = [

        "job application",
        "general application",
        "job seeker inquiry",
        "application status",
        "existing client support",
        "billing & timesheets",
        "recruiting",
        "applicant"

    ];

    return recruitingTypes.includes(type)
        ? "recruiting"
        : "sales";
}


/* SELECT EMAIL RECIPIENT */

function getRecipient(territory, department) {

    return BC_ROUTING[territory][department];
}


/* FORMAT EMAIL FIELD LABELS */

function formatFieldName(name) {

    return name

        .replace(/\[\]/g, "")

        .replace(/[_-]/g, " ")

        .replace(/\b\w/g, function (letter) {

            return letter.toUpperCase();

        });
}


/* BUILD EMAIL MESSAGE */

function buildEmailBody(form, inquiry, location) {

    const formData = new FormData(form);

    const fields = new Map();

    for (const [name, value] of formData.entries()) {

        if (
            typeof value !== "string" ||
            !value.trim()
        ) {
            continue;
        }

        if (
            name === "inquiry" ||
            name === "form_type"
        ) {
            continue;
        }

        if (!fields.has(name)) {
            fields.set(name, []);
        }

        fields.get(name).push(value.trim());
    }

    const lines = [

        "BC TECH STAFFING",

        inquiry.toUpperCase(),

        "",

        "Verified ZIP Code Location: " +
            location.city + ", " + location.state,

        "",

        "----------------------------------------",

        ""

    ];

    fields.forEach(function (values, name) {

        lines.push(

            formatFieldName(name) +
            ": " +
            values.join(", ")

        );

        lines.push("");

    });

    lines.push(
        "----------------------------------------"
    );

    lines.push(
        "Submitted through the BC Tech Staffing website."
    );

    if (
        inquiry.toLowerCase() === "job application" ||
        inquiry.toLowerCase() === "general application"
    ) {

        lines.push("");

        lines.push(
            "Applicant: Please attach your resume " +
            "before sending, if applicable."
        );
    }

    return lines.join("\r\n");
}


/* BUILD EMAIL SUBJECT */

function buildEmailSubject(form, inquiry, location) {

    const formData = new FormData(form);

    const position =
        String(formData.get("position") || "").trim();

    const cityState =
        location.city + ", " + location.state;

    if (
        inquiry.toLowerCase() === "job application" &&
        position &&
        position.toLowerCase() !== "general application"
    ) {

        return "Job Application - " +
            position + " - " + cityState;
    }

    return inquiry + " - " + cityState;
}


/* DISPLAY FORM STATUS */

function showFormStatus(form, message, isError) {

    let status = form.querySelector(".status");

    if (!status) {

        status = document.createElement("p");

        status.className = "status";

        status.setAttribute("role", "status");

        form.appendChild(status);
    }

    status.textContent = message;

    status.style.color = isError
        ? "#a12626"
        : "#123653";
}


/* PROCESS WEBSITE FORMS */

async function processBCForm(event) {

    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
        return;
    }

    const formData = new FormData(form);

    const zip = String(

        formData.get("zip") ||
        formData.get("zipcode") ||
        formData.get("zip_code") ||
        ""

    ).trim();

    let inquiry = String(

        formData.get("inquiry") ||
        form.dataset.inquiry ||
        "General Inquiry"

    ).trim();

    const position = String(
        formData.get("position") || ""
    ).trim();

    if (
        inquiry.toLowerCase() === "job application" &&
        (
            !position ||
            position.toLowerCase() ===
                "general application"
        )
    ) {

        inquiry = "General Application";
    }

    const submitButton =
        form.querySelector('[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
    }

    showFormStatus(
        form,
        "Verifying location and preparing your email...",
        false
    );

    try {

        const location =
            await determineTerritory(zip);

        const department =
            determineDepartment(inquiry);

        const recipient =
            getRecipient(
                location.territory,
                department
            );

        const subject =
            buildEmailSubject(
                form,
                inquiry,
                location
            );

        const body =
            buildEmailBody(
                form,
                inquiry,
                location
            );

        const mailtoLink =

            "mailto:" + recipient +

            "?subject=" +
            encodeURIComponent(subject) +

            "&body=" +
            encodeURIComponent(body);

        showFormStatus(

            form,

            "Your email draft is ready. " +
            "Please press Send in your email application. " +
            "Your information has not been submitted yet.",

            false
        );

        window.location.href = mailtoLink;

    } catch (error) {

        showFormStatus(

            form,

            error.message +
            " Please verify your ZIP code and try again. " +
            "If the problem continues, contact our office.",

            true
        );

    } finally {

        if (submitButton) {
            submitButton.disabled = false;
        }
    }
}


/* CONNECT ALL WEBSITE FORMS */

document.addEventListener(

    "DOMContentLoaded",

    function () {

        document.querySelectorAll(

            "form[data-bc-form]"

        ).forEach(function (form) {

            form.addEventListener(
                "submit",
                processBCForm
            );

        });

    }
);
