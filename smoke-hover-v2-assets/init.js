"use strict";

async function startDemo() {
    const hero = document.querySelector(".section.hero-home");
    const wordmark = document.querySelector(".demo-wordmark");
    const status = document.querySelector(".status");
    try {
        oA({ containerSelector: ".section-w" });
        await lA({
            base: wordmark,
            baseBg: "#ffffff",
            reveal: "rgba(0,0,0,0)",
            hideOriginal: true
        });
        hero.style.backgroundColor = "transparent";
    } catch (error) {
        try { aA(); } catch {}
        document.querySelector(".mask-reveal-canvas")?.remove();
        wordmark.style.visibility = "visible";
        hero.style.backgroundColor = "#fff";
        status.hidden = false;
        console.error("Could not start the fluid effect", error);
    }
}
startDemo();
