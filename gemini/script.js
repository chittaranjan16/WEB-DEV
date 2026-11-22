document.addEventListener("DOMContentLoaded", () => {
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalBody = document.getElementById("modalBody");
    const modalClose = document.getElementById("modalClose");

    // 1. Open Expandable Card Modal
    function openModal(templateId) {
        const template = document.getElementById(templateId);
        if (!template) return;

        modalBody.innerHTML = "";
        modalBody.appendChild(template.content.cloneNode(true));
        modalBackdrop.classList.add("active");
    }

    function closeModal() {
        modalBackdrop.classList.remove("active");
    }

    document.querySelectorAll(".expandable-card").forEach(card => {
        card.addEventListener("click", () => {
            const modalId = card.getAttribute("data-modal");
            openModal(modalId);
        });
    });

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    // 2. Tap-to-Flip Support for Touch Devices
    document.querySelectorAll(".flip-card").forEach(card => {
        card.addEventListener("click", (e) => {
            // Prevent flipping back if clicking a link or copy button inside
            if (e.target.closest("a") || e.target.closest("button")) return;
            card.classList.toggle("flipped");
        });
    });

    // 3. Copy Email Button inside Box 4 Flip Card
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", () => {
            navigator.clipboard.writeText("hello@example.com").then(() => {
                const originalText = copyEmailBtn.textContent;
                copyEmailBtn.textContent = "✓ Copied!";
                setTimeout(() => {
                    copyEmailBtn.textContent = originalText;
                }, 2000);
            });
        });
    }

    // 4. Hero Buttons & Navbar Quick-Triggers
    document.getElementById("exploreBtn").addEventListener("click", () => {
        openModal("projectsModal");
    });

    document.getElementById("storyQuickBtn").addEventListener("click", () => {
        openModal("storyModal");
    });

    document.querySelectorAll(".navlinks a").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("data-trigger");
            const targetBox = document.getElementById(targetId);
            if (!targetBox) return;

            targetBox.scrollIntoView({ behavior: "smooth", block: "center" });
            targetBox.classList.remove("highlight-pulse");
            void targetBox.offsetWidth; // trigger reflow
            targetBox.classList.add("highlight-pulse");

            if (targetBox.classList.contains("flip-card")) {
                targetBox.classList.add("flipped");
            }
        });
    });

    // 5. Live IST Clock in Hero Card
    const istTimeEl = document.getElementById("istTime");
    function updateISTClock() {
        const now = new Date();
        const options = {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        };
        istTimeEl.textContent = `IST ${now.toLocaleTimeString("en-IN", options)}`;
    }
    updateISTClock();
    setInterval(updateISTClock, 30000);
});