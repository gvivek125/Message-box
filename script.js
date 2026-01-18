document.addEventListener("DOMContentLoaded", () => {
    const textarea = document.getElementById("message");
    const charCounter = document.getElementById("charCounter");
    const warning = document.getElementById("warning");
    const maxLength = 200;

    const music = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");
    const scrollContainer = document.getElementById("scrollContainer");

    let musicPlaying = false;

    // PLAY BGM on first user click
    document.addEventListener("click", () => {
        if (!musicPlaying) {
            music.volume = 0.25;
            music.play().catch(()=>{});
            musicPlaying = true;
            musicToggle.innerText = "🔊 Music ON";
        }
    }, { once: true });

    // Toggle music
    musicToggle.addEventListener("click", () => {
        if (musicPlaying) {
            music.pause();
            musicToggle.innerText = "🔇 Music OFF";
        } else {
            music.play();
            musicToggle.innerText = "🔊 Music ON";
        }
        musicPlaying = !musicPlaying;
    });

    // Character counter
    textarea.addEventListener("input", () => {
        const currentLength = textarea.value.length;

        if (currentLength >= maxLength) {
            warning.classList.remove("hidden");
            textarea.value = textarea.value.substring(0, maxLength);
        } else {
            warning.classList.add("hidden");
        }

        charCounter.innerText = `${currentLength} / ${maxLength} characters`;
    });

    // Enter key creates animated scroll message
    textarea.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            e.preventDefault();
            const messageText = textarea.value.trim();
            if (messageText === "") return;

            const scrollDiv = document.createElement("div");
            scrollDiv.classList.add("scrollMessage");
            scrollDiv.innerText = messageText;
            scrollContainer.appendChild(scrollDiv);

            // Remove message after animation
            setTimeout(() => {
                scrollDiv.remove();
            }, 5000);

            textarea.value = "";
            charCounter.innerText = `0 / ${maxLength} characters`;
        }
    });
});
