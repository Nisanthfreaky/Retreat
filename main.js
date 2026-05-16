const data = [

{
    title: "Architecture Rooted in Time",

    text: `Timeless in every sense—our architecture reflects a classic
    aesthetic, blending natural tones and enduring design principles.
    Paired with thoughtful technology, it ensures a lifestyle that
    never feels outdated.`,

    image: "/Imgs/Room1.jpg"
},

{
    title: "Natural Flow & Light",

    text: `Every home embraces sunlight and natural breeze,
    creating calm and comfort from dawn to dusk.`,

    image: "/Imgs/Room2.jpg"
},

{
    title: "Materials that carry Legacy",

    text: `Each material is carefully chosen for durability,
    elegance, and graceful aging over time.`,

    image: "/Imgs/img3.png"
},

{
    title: "Crafted for Generations",

    text: `Designed with precision engineering and timeless
    craftsmanship to stand strong for future generations.`,

    image: "/Imgs/Room1.jpg"
}

];

function changeContent(index){

    // CONTENT CHANGE

    document.getElementById("mainTitle").innerText =
        data[index].title;

    document.getElementById("mainText").innerText =
        data[index].text;

    document.getElementById("mainImage").src =
        data[index].image;

    // ACTIVE BUTTON CHANGE

    const buttons =
        document.querySelectorAll(".tab-btn");

    buttons.forEach((btn)=>{
        btn.classList.remove("active");
    });

    buttons[index].classList.add("active");
}
const furnishedImages = [
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1400&auto=format&fit=crop"
];

const semiImages = [
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1400&auto=format&fit=crop"
];

const gallery = document.getElementById("gallery");
const tabs = document.querySelectorAll(".tab");

let currentTab = "furnished";
let currentIndex = 0;

/* Render Gallery */

function renderGallery() {

    gallery.innerHTML = "";

    const images =
        currentTab === "furnished"
        ? furnishedImages
        : semiImages;

    let visibleImages = [];

    /* Show 4 Images */

    for (let i = 0; i < 4; i++) {

        const index = (currentIndex + i) % images.length;

        visibleImages.push(images[index]);
    }

    visibleImages.forEach((image) => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${image}" alt="Apartment">
        `;

        gallery.appendChild(card);

    });
}

/* Initial Load */

renderGallery();

/* Tabs */

tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));

        tab.classList.add("active");

        currentTab = tab.dataset.tab;

        currentIndex = 0;

        renderGallery();
    });

});

/* Next Arrow */

document.getElementById("nextBtn").addEventListener("click", () => {

    const images =
        currentTab === "furnished"
        ? furnishedImages
        : semiImages;

    currentIndex = (currentIndex + 1) % images.length;

    renderGallery();
});

/* Previous Arrow */

document.getElementById("prevBtn").addEventListener("click", () => {

    const images =
        currentTab === "furnished"
        ? furnishedImages
        : semiImages;

    currentIndex =
        (currentIndex - 1 + images.length) % images.length;

    renderGallery();
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    faqItems.forEach(faq => {
      if(faq !== item){
        faq.classList.remove("active");
      }
    });

    item.classList.toggle("active");

  });

});

const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

  e.preventDefault();

  // INPUT VALUES
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  // EMAIL VALIDATION
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // PHONE VALIDATION
  const phonePattern = /^[0-9]{10}$/;

  // CHECK EMPTY
  if(name === "" || email === "" || phone === ""){

    alert("Please fill all required fields.");
    return;

  }

  // EMAIL CHECK
  if(!email.match(emailPattern)){

    alert("Please enter a valid email address.");
    return;

  }

  // PHONE CHECK
  if(!phone.match(phonePattern)){

    alert("Please enter a valid 10-digit phone number.");
    return;

  }

//   // SUCCESS
//   successMessage.innerHTML = "Form submitted successfully!";

//   console.log({
//     FullName: name,
//     Email: email,
//     Phone: phone,
//     Message: message
//   });

  // RESET FORM
  form.reset();

});
// QUICK LINKS
const quickLinks = document.querySelectorAll(".footer-column ul li a");

quickLinks.forEach(link => {

  link.addEventListener("click", function(e){

    // ONLY FOR DEMO
    // REMOVE THIS if real pages exist

    const href = this.getAttribute("href");

    // Internal pages
    if(
      href === "index.html" ||
      href === "about.html" ||
      href === "explore.html" ||
      href === "blogs.html" ||
      href === "contact.html"
    ){

      e.preventDefault();

      alert(`Opening ${href}`);

    }

  });

});


// CONTACT BUTTONS
const footerButtons = document.querySelectorAll(".footer-btn");

footerButtons.forEach(button => {

  button.addEventListener("mouseenter", () => {

    button.style.transform = "translateY(-2px)";

  });

  button.addEventListener("mouseleave", () => {

    button.style.transform = "translateY(0px)";

  });

});


// SOCIAL ICONS
const socialIcons = document.querySelectorAll(".social-icon");

socialIcons.forEach(icon => {

  icon.addEventListener("click", () => {

    console.log("Social media clicked");

  });

});


// FREE VISIT BUTTON
const visitBtn = document.querySelector(".visit-btn");

visitBtn.addEventListener("click", function(e){

  const href = this.getAttribute("href");

  // DEMO ONLY
  // REMOVE IF contact.html EXISTS

  if(href === "contact.html"){

    e.preventDefault();

    alert("Redirecting to Free Visit Booking Page");

  }

});


// FOOTER FADE-IN ANIMATION
window.addEventListener("load", () => {

  const footer = document.querySelector(".footer");

  footer.style.opacity = "0";
  footer.style.transform = "translateY(40px)";

  setTimeout(() => {

    footer.style.transition = "all 0.8s ease";

    footer.style.opacity = "1";
    footer.style.transform = "translateY(0px)";

  }, 200);

});