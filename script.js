const slides = [
  `<div class="flex-shrink-0 w-full h-[100vh] flex flex-col md:flex-row">
      <aside class="basis-1/2 h-1/2 md:h-full flex justify-center items-center">
        <img class="w-full h-full object-cover" src="assets/couro/1.png" alt="">
      </aside>
      <aside class="basis-1/2 h-1/2 md:h-full flex flex-col justify-center items-center gap-5 md:gap-9 text-center px-4">
        <h1 class="text-5xl md:text-8xl text-[#006596] font-semibold">Integrity</h1>
        <p class="text-2xl md:text-4xl text-[#494949] font-[Inter]">Quality, honesty, and <br> trust at every step.</p>
      </aside>
  </div>`,

  `<div class="flex-shrink-0 w-full h-[100vh] flex flex-col md:flex-row">
      <aside class="basis-1/2 h-1/2 md:h-full flex justify-center items-center">
        <img class="w-full h-full object-cover" src="assets/couro/2.png" alt="">
      </aside>
      <aside class="basis-1/2 h-1/2 md:h-full flex flex-col justify-center items-center gap-5 md:gap-9 text-center px-4">
        <h1 class="text-5xl md:text-8xl text-[#006596] font-semibold">Connection</h1>
        <p class="text-2xl md:text-4xl text-[#494949] font-[Inter]">Building homes that bind <br> families and communities.</p>
      </aside>
  </div>`,

  `<div class="flex-shrink-0 w-full h-[100vh] flex flex-col md:flex-row">
      <aside class="basis-1/2 h-1/2 md:h-full flex justify-center items-center">
        <img class="w-full h-full object-cover" src="assets/couro/3.png" alt="">
      </aside>
      <aside class="basis-1/2 h-1/2 md:h-full flex flex-col justify-center items-center gap-5 md:gap-9 text-center px-4">
        <h1 class="text-5xl md:text-8xl text-[#006596] font-semibold">Timely <br> Delivery</h1>
        <p class="text-2xl md:text-4xl text-[#494949] font-[Inter]">We honour our <br> commitments, delivering <br>your home on time, every time.</p>
      </aside>
  </div>`,

  `<div class="flex-shrink-0 w-full h-[100vh] flex flex-col md:flex-row">
      <aside class="basis-1/2 h-1/2 md:h-full flex justify-center items-center">
        <img class="w-full h-full object-cover" src="assets/couro/4.png" alt="">
      </aside>
      <aside class="basis-1/2 h-1/2 md:h-full flex flex-col justify-center items-center gap-5 md:gap-9 text-center px-4">
        <h1 class="text-5xl md:text-8xl text-[#006596] font-semibold">Purpose</h1>
        <p class="text-2xl md:text-4xl text-[#494949] font-[Inter]">Every brick is laid <br> with intention, every corner is built with emotion.</p>
      </aside>
  </div>`,

  `<div class="flex-shrink-0 w-full h-[100vh] flex flex-col md:flex-row">
      <aside class="basis-1/2 h-1/2 md:h-full flex justify-center items-center">
        <img class="w-full h-full object-cover" src="assets/couro/5.png" alt="">
      </aside>
      <aside class="basis-1/2 h-1/2 md:h-full flex flex-col justify-center items-center gap-5 md:gap-9 text-center px-4">
        <h1 class="text-5xl md:text-8xl text-[#006596] font-semibold">Durability</h1>
        <p class="text-2xl md:text-4xl text-[#494949] font-[Inter]">We create for today, and for the generations that follow.</p>
      </aside>
  </div>`
];


const carousel = document.getElementById("carousel");
const dotsContainer = document.getElementById("dots");

// Render slides
slides.forEach((slide, index) => {
  carousel.innerHTML += slide;
  const dot = document.createElement("button");
  dot.className = "w-3 h-3 rounded-full bg-[#D9D9D9]";
  dot.addEventListener("click", () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

let currentIndex = 0;
const totalSlides = slides.length;
const allDots = dotsContainer.querySelectorAll("button");

function updateCarousel() {
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
  allDots.forEach((dot, i) => {
    dot.classList.toggle("bg-[#006596]", i === currentIndex);
    dot.classList.toggle("bg-[#D9D9D9]", i !== currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
}

function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
}

updateCarousel();

// Optional: auto slide every 3 seconds
setInterval(nextSlide, 3000);

//Popup form
const openBtn = document.getElementById("openFormBtn");
const closeBtn = document.getElementById("closeFormBtn");
const popup = document.getElementById("popupForm");

openBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  popup.classList.add("hidden");
});

// Close popup when clicking outside the form
popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.classList.add("hidden");
});

// Google Sheet Form Submission
const form = document.forms["contactForm"];
const scriptURL = "https://script.google.com/macros/s/AKfycbzHMz1J7Xik9vE3Vd9vFSHAlDKXsnCIf0ctixY8tAdZV2iiuP1Mo4CisY4ON9be81fO6w/exec"; // Replace with your actual Google Apps Script URL

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Create form data object
  const formData = new FormData(form);

  // Show loading state
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = "Submitting...";
  submitButton.disabled = true;

  fetch(scriptURL, {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.text();
    })
    .then(() => {
      alert("Thank you! Your form has been submitted successfully.");
      form.reset();
      popup.classList.add("hidden");
    })
    .catch((error) => {
      console.error("Error!", error.message);
      alert("There was an error submitting the form. Please try again.");
    })
    .finally(() => {
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    });
});

//Mobile Nav Bar
const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });