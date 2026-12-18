const demoImage = document.getElementById("demo-image");
const controls = document.getElementById("effect-controls");
const effectStatus = document.getElementById("effect-status");
const effectButtons = Array.from(controls.querySelectorAll(".effect-btn"));

const EFFECT_CLASSES = effectButtons.map((btn) => `fx-${btn.dataset.effect}`);

/**
 * Apply the selected CSS3/SVG filter class to the showcase image and sync toolbar state.
 * @param {string} effectName
 */
const applyEffect = (effectName) => {
    demoImage.classList.remove(...EFFECT_CLASSES);
    demoImage.classList.add(`fx-${effectName}`);
    demoImage.dataset.activeEffect = effectName;

    effectButtons.forEach((btn) => {
        const isSelected = btn.dataset.effect === effectName;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
        if (isSelected && effectStatus) {
            effectStatus.textContent = `Hiệu ứng: ${btn.textContent.trim()}`;
        }
    });
};

controls.addEventListener("click", (event) => {
    const button = event.target.closest(".effect-btn");
    if (!button) {
        return;
    }

    applyEffect(button.dataset.effect);
});

/**
 * Keyboard navigation for the 13-button filter toolbar (Arrow keys, Home, End).
 */
controls.addEventListener("keydown", (event) => {
    const currentIndex = effectButtons.indexOf(event.target);
    if (currentIndex === -1) {
        return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextBtn = effectButtons[(currentIndex + 1) % effectButtons.length];
        nextBtn.focus();
        applyEffect(nextBtn.dataset.effect);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevBtn =
            effectButtons[
                (currentIndex - 1 + effectButtons.length) % effectButtons.length
            ];
        prevBtn.focus();
        applyEffect(prevBtn.dataset.effect);
    } else if (event.key === "Home") {
        event.preventDefault();
        const firstBtn = effectButtons[0];
        firstBtn.focus();
        applyEffect(firstBtn.dataset.effect);
    } else if (event.key === "End") {
        event.preventDefault();
        const lastBtn = effectButtons[effectButtons.length - 1];
        lastBtn.focus();
        applyEffect(lastBtn.dataset.effect);
    }
});

applyEffect("gray");
