// ===================================
// A LOVE BEYOND TIME
// Complete JavaScript
// ===================================


// 1. CUSTOM CURSOR

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
    if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    }
});


// 2. ENVELOPE OPENING ANIMATION

const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");
const opening = document.getElementById("opening");

if (openBtn && envelope && opening) {

    openBtn.addEventListener("click", () => {

        if (openBtn.disabled) return;

        openBtn.disabled = true;

        envelope.classList.add("open");

        setTimeout(() => {
            opening.classList.add("hide");
        }, 1500);

    });

}


// 3. FLOATING HEARTS

function createHeart(x, y) {

    const heart = document.createElement("div");

    heart.innerHTML = "♡";

    heart.style.position = "fixed";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.style.color = "#df8eaa";
    heart.style.fontSize = "22px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "10001";

    document.body.appendChild(heart);

    heart.animate([
        {
            transform: "translateY(0) scale(1)",
            opacity: 1
        },
        {
            transform: "translateY(-70px) scale(1.8)",
            opacity: 0
        }
    ], {
        duration: 1000
    });

    setTimeout(() => heart.remove(), 1000);

}

document.addEventListener("click", (e) => {

    if (e.target.closest("button, a, .memory-card")) {
        createHeart(e.clientX, e.clientY);
    }

});


// 4. FALLING FLOWER PETALS

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    const flowers = ["🌸", "🌷", "🌺", "♡"];

    petal.innerHTML = flowers[
        Math.floor(Math.random() * flowers.length)
    ];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (12 + Math.random() * 15) + "px";

    petal.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 11000);

}

setInterval(createPetal, 1200);


// 5. PHOTO GALLERY FULLSCREEN

const cards = document.querySelectorAll(".memory-card");

const viewer = document.getElementById("imageViewer");

const viewerImage = document.getElementById("viewerImage");

const closeViewer = document.getElementById("closeViewer");


cards.forEach(card => {

    card.addEventListener("click", () => {

        const img = card.querySelector("img");

        if (img && viewer && viewerImage) {

            viewerImage.src = img.src;

            viewer.style.display = "flex";

        }

    });

});


if (closeViewer && viewer) {

    closeViewer.addEventListener("click", () => {

        viewer.style.display = "none";

    });

    viewer.addEventListener("click", (e) => {

        if (e.target === viewer) {
            viewer.style.display = "none";
        }

    });

}


// 6. GSAP SCROLL ANIMATIONS

if (typeof gsap !== "undefined") {

    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);

    }

    gsap.utils.toArray(
        ".section"
    ).forEach(section => {

        gsap.from(
            section.querySelectorAll(
                "h2, p, .memory-card, .story-box, .letter-card"
            ),
            {
                y: 50,
                opacity: 0,
                duration: 1.2,
                stagger: 0.15,

                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            }
        );

    });


    // FINAL SECTION

    gsap.from(".final-content", {

        opacity: 0,
        y: 60,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".final-section",
            start: "top 75%"
        }

    });

}


// 7. SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


console.log("A Love Beyond Time - Website Loaded Successfully ❤️");

// SECRET LOVE LETTER FIX

document.addEventListener("DOMContentLoaded", function () {

    const envelope = document.getElementById("letterEnvelope");
    const button = document.getElementById("openLetterBtn");

    if (!envelope || !button) {
        console.error("Letter elements not found!");
        return;
    }

    button.addEventListener("click", function () {

        envelope.classList.toggle("open");

        if (envelope.classList.contains("open")) {
            button.textContent = "Close My Letter 💌";
        } else {
            button.textContent = "Open My Letter 💌";
        }

    });

});


// FLOATING HEARTS WHEN LETTER OPENS

function createLetterHearts() {

    const symbols = ["❤️", "💕", "🌸", "💗", "🌷", "✨"];

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 90 + 5 + "%";
        heart.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

// Connect to existing letter button

const letterButton = document.getElementById("openLetterBtn");

if (letterButton) {
    letterButton.addEventListener("click", function () {

        const envelope = document.getElementById("letterEnvelope");

        if (envelope && envelope.classList.contains("open")) {
            createLetterHearts();
        }

    });
}

// OUR UNIVERSE - INTERACTIVE STARS

const memoryStars = document.querySelectorAll(".memory-star");
const starMessage = document.getElementById("starMessage");

if (starMessage) {

    memoryStars.forEach((star) => {

        star.addEventListener("click", () => {

            const message = star.getAttribute("data-message");

            starMessage.style.opacity = "0";

            setTimeout(() => {
                starMessage.textContent = message;
                starMessage.style.opacity = "1";
            }, 300);

        });

    });

}

// MESSAGE TRANSITION

if (starMessage) {
    starMessage.style.transition = "opacity 0.3s ease";
}   

// SPECIAL DATES TIMELINE

const timelineButtons = document.querySelectorAll(".timeline-btn");

timelineButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const details = button.nextElementSibling;

        details.classList.toggle("show");

        if (details.classList.contains("show")) {
            button.textContent = "Close Memory";
        } else {
            button.textContent = "Read Memory";
        }

    });

});


// ===================================
// SUPABASE - FOREVER GALLERY
// ===================================

const SUPABASE_URL =
"https://nwtiheywttxueqymffom.supabase.co";

const SUPABASE_KEY =
"sb_publishable_QSJDBLVZarnWb8SXaWB5mw_7cjsl057";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const BUCKET = "forever-gallery";


// ADMIN LOGIN

async function adminLogin() {

    const password = document.getElementById("adminPassword").value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: "sarujan0521saru@gmail.com",
        password: password
    });

    if (error) {
        alert("Login failed: " + error.message);
        return;
    }

    document.getElementById("uploadArea").style.display = "block";
    document.getElementById("logoutBtn").style.display = "inline-block";
    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("adminPassword").style.display = "none";

    alert("Welcome Admin ❤️");
    loadGallery();
}


// ADMIN LOGOUT

async function adminLogout() {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("uploadArea").style.display = "none";
    document.getElementById("logoutBtn").style.display = "none";
    document.getElementById("loginBtn").style.display = "inline-block";
    document.getElementById("adminPassword").style.display = "inline-block";

    loadGallery();
}


// LOAD GALLERY

async function loadGallery() {

    const gallery = document.getElementById("photoGallery");

    if (!gallery) return;

    gallery.innerHTML = "";

    const { data: files, error } = await supabaseClient
        .storage.from(BUCKET)
        .list("", { limit: 1000 });

    if (error) {
        console.error(error.message);
        return;
    }

    const { data: authData } = await supabaseClient.auth.getUser();

    const isAdmin = !!authData.user;

    files
        .filter(file => file.name && file.metadata)
        .forEach(file => {

            const { data } = supabaseClient
                .storage.from(BUCKET)
                .getPublicUrl(file.name);

            const card = document.createElement("div");
            card.className = "photo-card";

            const img = document.createElement("img");
            img.src = data.publicUrl;
            img.alt = "A beautiful memory";
            img.loading = "lazy";

            card.appendChild(img);

            if (isAdmin) {

                const deleteBtn = document.createElement("button");
                deleteBtn.className = "delete-photo";
                deleteBtn.textContent = "Delete";

                deleteBtn.onclick = () => deletePhoto(file.name);

                card.appendChild(deleteBtn);
            }

            gallery.appendChild(card);
        });
}


// UPLOAD PHOTOS

async function uploadImages() {

    const input = document.getElementById("imageUpload");
    const files = Array.from(input.files);

    if (!files.length) {
        alert("Please select photos!");
        return;
    }

    const { data: authData } = await supabaseClient.auth.getUser();

    if (!authData.user) {
        alert("Please login first!");
        return;
    }

    for (const file of files) {

        if (!file.type.startsWith("image/")) continue;

        const safeName =
            `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

        const { error } = await supabaseClient
            .storage.from(BUCKET)
            .upload(safeName, file);

        if (error) {
            alert("Upload failed: " + error.message);
            return;
        }
    }

    alert("Photos added successfully ❤️");

    input.value = "";
    loadGallery();
}


// DELETE PHOTO

async function deletePhoto(fileName) {

    const { data: authData } = await supabaseClient.auth.getUser();

    if (!authData.user) {
        alert("Admin login required!");
        return;
    }

    if (!confirm("Delete this memory photo?")) return;

    const { error } = await supabaseClient
        .storage.from(BUCKET)
        .remove([fileName]);

    if (error) {
        alert(error.message);
        return;
    }

    alert("Photo deleted ❤️");
    loadGallery();
}


// INITIALIZE GALLERY

async function initializeGallery() {

    const { data } = await supabaseClient.auth.getUser();

    if (data.user) {

        document.getElementById("uploadArea").style.display = "block";
        document.getElementById("logoutBtn").style.display = "inline-block";
        document.getElementById("loginBtn").style.display = "none";
        document.getElementById("adminPassword").style.display = "none";
    }

    loadGallery();
}

initializeGallery();

console.log("A Love Beyond Time - Gallery Connected ❤️");
