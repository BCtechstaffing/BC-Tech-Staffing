
/* BC TECH STAFFING
   Shared Website Navigation & Footer
   ================================= */

document.addEventListener("DOMContentLoaded", function () {

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    /* SHARED HEADER */

    const headerHTML = `
        <div class="top">
            Brownsville:
            <a href="tel:+19565909085">
                956-590-9085
            </a>
            &nbsp; | &nbsp;
            National Sales:
            <a href="tel:+17138874923">
                713-887-4923
            </a>
        </div>

        <header>
            <a href="index.html"
               aria-label="BC Tech Staffing Home">
                <img src="logo.jpg"
                     alt="BC Tech Staffing Logo">
            </a>

            <button id="menu"
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded="false"
                    aria-controls="navigation">
                &#9776; Menu
            </button>

            <nav id="navigation"
                 aria-label="Main navigation">

                <a href="index.html">Home</a>

                <a href="about.html">About Us</a>

                <details>
                    <summary>Employers</summary>

                    <a href="services.html">
                        Staffing Solutions
                    </a>

                    <a href="temporary-staffing.html">
                        Temporary Staffing
                    </a>

                    <a href="temp-to-hire.html">
                        Temp-to-Hire
                    </a>

                    <a href="request.html">
                        Request Talent
                    </a>
                </details>

                <a href="direct-hire.html">
                    Direct Hire
                </a>

                <a href="industries.html">
                    Industries
                </a>

                <details>
                    <summary>Job Seekers</summary>

                    <a href="careers.html">
                        Career Opportunities
                    </a>

                    <a href="jobs.html">
                        Current Job Openings
                    </a>

                    <a href="apply.html">
                        Apply Now
                    </a>
                </details>

                <a href="locations.html">
                    Locations &amp; Coverage
                </a>

                <a href="contact.html">
                    Contact Us
                </a>

            </nav>
        </header>
    `;

    const headerContainer =
        document.getElementById("site-header");

    if (headerContainer) {
        headerContainer.innerHTML = headerHTML;
    }

    /* SHARED FOOTER */

    const footerHTML = `
        <footer>

            <div class="grid">

                <div>
                    <a href="index.html">
                        <img src="logo.jpg"
                             alt="BC Tech Staffing Logo">
                    </a>

                    <h3>BC Tech Staffing</h3>

                    <p>
                        More Than Just Staffing.
                    </p>

                    <p>
                        Texas Roots. Nationwide Reach.
                    </p>

                    <p>
                        Connecting exceptional talent
                        with leading organizations
                        nationwide.
                    </p>
                </div>

                <div>
                    <h3>Corporate Headquarters</h3>

                    <p>
                        1805 Ruben M. Torres Blvd.<br>
                        Suite B-21<br>
                        Brownsville, TX 78521
                    </p>

                    <a href="tel:+19565909085">
                        956-590-9085
                    </a>

                    <p>
                        Monday - Friday<br>
                        8:00 AM - 5:00 PM
                    </p>

                    <a href="https://www.google.com/maps/search/?api=1&query=1805+Ruben+M+Torres+Blvd+Suite+B-21+Brownsville+TX+78521"
                       target="_blank"
                       rel="noopener noreferrer">
                        Get Directions
                    </a>
                </div>

                <div>
                    <h3>San Antonio Office</h3>

                    <p>
                        84 NE Loop 410<br>
                        San Antonio, TX 78216
                    </p>

                    <a href="tel:+12109908186">
                        210-990-8186
                    </a>

                    <p>
                        Monday - Friday<br>
                        8:00 AM - 5:00 PM
                    </p>

                    <a href="https://www.google.com/maps/search/?api=1&query=84+NE+Loop+410+San+Antonio+TX+78216"
                       target="_blank"
                       rel="noopener noreferrer">
                        Get Directions
                    </a>

                    <h3>
                        National Sales &amp;
                        Client Relations
                    </h3>

                    <a href="tel:+17138874923">
                        713-887-4923
                    </a>
                </div>

                <div>
                    <h3>Employers</h3>

                    <a href="services.html">
                        Staffing Solutions
                    </a>

                    <a href="temporary-staffing.html">
                        Temporary Staffing
                    </a>

                    <a href="temp-to-hire.html">
                        Temp-to-Hire
                    </a>

                    <a href="direct-hire.html">
                        Direct Hire
                    </a>

                    <a href="industries.html">
                        Industries We Serve
                    </a>

                    <a href="request.html">
                        Request Talent
                    </a>
                </div>

                <div>
                    <h3>Job Seekers</h3>

                    <a href="careers.html">
                        Career Opportunities
                    </a>

                    <a href="jobs.html">
                        Current Job Openings
                    </a>

                    <a href="apply.html">
                        Apply Now
                    </a>

                    <h3>Company</h3>

                    <a href="about.html">
                        About Us
                    </a>

                    <a href="locations.html">
                        Locations &amp; Coverage
                    </a>

                    <a href="contact.html">
                        Contact Us
                    </a>
                </div>

            </div>

            <hr>

            <div style="text-align:center;
                        font-size:13px;">

                <p>
                    BC Tech Staffing is committed
                    to equal employment opportunity.
                </p>

                <a href="privacy.html"
                   style="display:inline-block;
                          margin:5px 12px;">
                    Privacy Policy
                </a>

                <a href="eeo.html"
                   style="display:inline-block;
                          margin:5px 12px;">
                    Equal Employment Opportunity
                </a>

                <p style="margin-top:15px;">
                    &copy; ${new Date().getFullYear()}
                    BC Tech Staffing.
                    All Rights Reserved.
                </p>

            </div>

        </footer>
    `;

    const footerContainer =
        document.getElementById("site-footer");

    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }

    /* MOBILE MENU */

    const menuButton =
        document.getElementById("menu");

    const navigation =
        document.getElementById("navigation");

    function closeMenu() {

        if (!navigation || !menuButton) return;

        navigation.classList.remove("open");

        menuButton.setAttribute(
            "aria-expanded", "false"
        );

        menuButton.innerHTML = "&#9776; Menu";

        navigation.querySelectorAll("details")
            .forEach(function (item) {
                item.removeAttribute("open");
            });
    }

    if (menuButton && navigation) {

        menuButton.addEventListener(
            "click",
            function () {

                const isOpen =
                    navigation.classList.toggle("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                menuButton.innerHTML = isOpen
                    ? "&#10005; Close"
                    : "&#9776; Menu";
            }
        );

        navigation.querySelectorAll("a")
            .forEach(function (link) {

                link.addEventListener(
                    "click",
                    closeMenu
                );

                if (
                    link.getAttribute("href")
                    === currentPage
                ) {
                    link.setAttribute(
                        "aria-current",
                        "page"
                    );

                    link.style.color = "#176c9c";
                }
            });
    }

    /* NAVIGATION DROPDOWNS */

    const dropdowns =
        document.querySelectorAll("nav details");

    dropdowns.forEach(function (dropdown) {

        dropdown.addEventListener(
            "toggle",
            function () {

                if (!dropdown.open) return;

                dropdowns.forEach(function (other) {

                    if (other !== dropdown) {
                        other.removeAttribute("open");
                    }

                });
            }
        );
    });

    /* CLOSE DROPDOWNS WHEN CLICKING OUTSIDE */

    document.addEventListener(
        "click",
        function (event) {

            dropdowns.forEach(function (dropdown) {

                if (!dropdown.contains(event.target)) {
                    dropdown.removeAttribute("open");
                }

            });
        }
    );

    /* ESCAPE KEY SUPPORT */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        }
    );

    /* AUTOMATIC FORM PREFILL */

    const params =
        new URLSearchParams(window.location.search);

    const allowedFields = [
        "position",
        "location",
        "category",
        "service",
        "inquiry"
    ];

    allowedFields.forEach(function (field) {

        const value = params.get(field);

        if (!value) return;

        document.querySelectorAll(
            '[name="' + field + '"]'
        ).forEach(function (element) {

            if (
                element.type === "checkbox" ||
                element.type === "radio"
            ) {

                if (
                    element.value.toLowerCase()
                    === value.toLowerCase()
                ) {
                    element.checked = true;
                }

            } else {

                if (
                    element.tagName === "SELECT"
                ) {

                    const matchingOption =
                        Array.from(element.options)
                        .find(function (option) {

                            return option.value
                                .toLowerCase()
                                === value.toLowerCase();

                        });

                    if (matchingOption) {
                        element.value =
                            matchingOption.value;
                    }

                } else {
                    element.value = value;
                }
            }
        });
    });

});
