const demoImage = document.getElementById("demo-image");
const controls = document.getElementById("effect-controls");
const effectButtons = Array.from(controls.querySelectorAll(".effect-btn"));

const EFFECT_CLASSES = effectButtons.map((btn) => `fx-${btn.dataset.effect}`);

const applyEffect = (effectName) => {
    demoImage.classList.remove(...EFFECT_CLASSES);
    demoImage.classList.add(`fx-${effectName}`);

    effectButtons.forEach((btn) => {
        const isSelected = btn.dataset.effect === effectName;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
    });
};

controls.addEventListener("click", (event) => {
    const button = event.target.closest(".effect-btn");
    if (!button) {
        return;
    }

    applyEffect(button.dataset.effect);
});

applyEffect("gray");
