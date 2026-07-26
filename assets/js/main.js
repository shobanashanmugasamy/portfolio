/* ==========================================================
   MAIN.JS
   Portfolio of Shobana Shanmugasamy
========================================================== */

"use strict";

/* ==========================================================
   INITIALIZATION
========================================================== */

document.addEventListener("DOMContentLoaded", initialize);

function initialize() {

    renderFeaturedArticles();

    renderArchiveArticles();

    initializeFilters();

    initializeSmoothScrolling();

    initializeActiveNavigation();

}





/* ==========================================================
   HELPERS
========================================================== */

function formatDate(dateString) {

    if (!dateString) return "";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-CA", {

        year: "numeric",

        month: "short",

        day: "numeric"

    });

}





/* ==========================================================
   FEATURED REPORTING
========================================================== */

function renderFeaturedArticles() {

    const container = document.getElementById("featured-grid");

    if (!container) return;

    container.innerHTML = "";

    featuredArticles.forEach(article => {

        const card = document.createElement("article");

        card.className = "featured-card";

        card.innerHTML = `

            <img
                class="featured-image"
                src="${article.image}"
                alt="${article.title}"
                loading="lazy">

            <div class="featured-content">

                <div class="featured-meta">

                    <span>${article.publication}</span>

                    <span>${formatDate(article.date)}</span>

                </div>

                <h3 class="featured-title">

                    ${article.title}

                </h3>

                <p class="featured-summary">

                    ${article.summary}

                </p>

                <a
                    class="featured-link"
                    href="${article.url}"
                    target="_blank"
                    rel="noopener noreferrer">

                    Read Story →

                </a>

            </div>

        `;

        container.appendChild(card);

    });

}





/* ==========================================================
   PUBLISHED WORK
========================================================== */

function renderArchiveArticles(data = archiveArticles) {

    const container = document.getElementById("article-list");

    if (!container) return;

    container.innerHTML = "";

    data.forEach(article => {

        const row = document.createElement("article");

        row.className = "article-row";

        row.innerHTML = `

            <div class="article-publication">

                ${article.publication}

            </div>

            <div class="article-content">

                <a
                    class="article-title"
                    href="${article.url}"
                    target="_blank"
                    rel="noopener noreferrer">

                    ${article.title}

                </a>

                <div class="article-beat">

                    ${article.beat}

                </div>

            </div>

            <div class="article-date">

                ${formatDate(article.date)}

            </div>

        `;

        container.appendChild(row);

    });

}
/* ==========================================================
   PUBLICATION FILTERS
========================================================== */

function initializeFilters() {

    const buttons = document.querySelectorAll(".filter-button");

    if (!buttons.length) return;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn => {

                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            const publication = button.dataset.filter;

            if (publication === "all") {

                renderArchiveArticles(archiveArticles);
                return;

            }

            const filtered = archiveArticles.filter(article =>
                article.publication === publication
            );

            renderArchiveArticles(filtered);

        });

    });

}





/* ==========================================================
   SMOOTH SCROLLING
========================================================== */

function initializeSmoothScrolling() {

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", function (event) {

                const targetId = this.getAttribute("href");

                if (targetId === "#") return;

                const target = document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",
                    block: "start"

                });

            });

        });

}





/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

function initializeActiveNavigation() {

    const sections = document.querySelectorAll("main section[id]");

    const navLinks = document.querySelectorAll(".nav-menu a");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const id = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${id}`) {

                        link.classList.add("active");

                    }

                });

            });

        },

        {

            rootMargin: "-120px 0px -50% 0px",
            threshold: 0.2

        }

    );

    sections.forEach(section => observer.observe(section));

}





/* ==========================================================
   OPTIONAL HELPERS
========================================================== */

function scrollToTop() {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

}

function openExternal(url) {

    window.open(url, "_blank", "noopener,noreferrer");

}
