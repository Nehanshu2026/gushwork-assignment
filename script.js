let currentIndex = 0;

const mainImage = document.getElementById("mainImage");

const leftArrow = document.querySelector(".left-arrow");

const rightArrow = document.querySelector(".right-arrow");

const thumbnails = document.querySelectorAll(".thumbnail img");

const imageContainer = document.querySelector(".image");

const zoomPreview = document.querySelector(".zoom-preview");

const zoomLens = document.querySelector(".zoom-lens");



// =========================
// ZOOM SETTINGS
// =========================

let zoomLevel = 2;

let isDragging = false;



// =========================
// IMAGE CHANGE
// =========================

function showImage(index){

  mainImage.src = thumbnails[index].src;

  thumbnails.forEach((thumb)=>{

    thumb.parentElement.style.border =
    "1px solid #CFD1D4";

  });

  thumbnails[index].parentElement.style.border =
  "2px solid #2B3990";

  updateZoom();

}



// =========================
// NEXT IMAGE
// =========================

rightArrow.addEventListener("click", ()=>{

  currentIndex++;

  if(currentIndex >= thumbnails.length){

    currentIndex = 0;

  }

  showImage(currentIndex);

});



// =========================
// PREVIOUS IMAGE
// =========================

leftArrow.addEventListener("click", ()=>{

  currentIndex--;

  if(currentIndex < 0){

    currentIndex = thumbnails.length - 1;

  }

  showImage(currentIndex);

});



// =========================
// THUMBNAIL CLICK
// =========================

thumbnails.forEach((thumb,index)=>{

  thumb.addEventListener("click", ()=>{

    currentIndex = index;

    showImage(currentIndex);

  });

});



// =========================
// CENTER LENS
// =========================

function centerLens(){

  const rect = imageContainer.getBoundingClientRect();

  const lensWidth = zoomLens.offsetWidth;

  const lensHeight = zoomLens.offsetHeight;

  const centerX =
  rect.width / 2 - lensWidth / 2;

  const centerY =
  rect.height / 2 - lensHeight / 2;

  zoomLens.style.left = centerX + "px";

  zoomLens.style.top = centerY + "px";

}

centerLens();



// =========================
// UPDATE ZOOM
// =========================

function updateZoom(){

  const rect = imageContainer.getBoundingClientRect();

  const lensX = zoomLens.offsetLeft;

  const lensY = zoomLens.offsetTop;

  zoomPreview.style.backgroundImage =
  `url(${mainImage.src})`;

  zoomPreview.style.backgroundSize =
  `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;

  const bgX = -(lensX * zoomLevel);

  const bgY = -(lensY * zoomLevel);

  zoomPreview.style.backgroundPosition =
  `${bgX}px ${bgY}px`;

}



// =========================
// SHOW PREVIEW
// =========================

imageContainer.addEventListener("mouseenter", ()=>{

  zoomPreview.style.display = "block";

  zoomLens.style.display = "flex";

});



// =========================
// HIDE PREVIEW
// =========================

imageContainer.addEventListener("mouseleave", ()=>{

  zoomPreview.style.display = "none";

  zoomLens.style.display = "none";

});



// =========================
// START DRAG
// =========================

zoomLens.addEventListener("mousedown",(e)=>{

  e.preventDefault();

  isDragging = true;

});



// =========================
// STOP DRAG
// =========================

document.addEventListener("mouseup", ()=>{

  isDragging = false;

});



// =========================
// MOVE LENS
// =========================

document.addEventListener("mousemove",(e)=>{

  if(!isDragging) return;

  const rect = imageContainer.getBoundingClientRect();

  const lensWidth = zoomLens.offsetWidth;

  const lensHeight = zoomLens.offsetHeight;

  let x =
  e.clientX - rect.left - lensWidth / 2;

  let y =
  e.clientY - rect.top - lensHeight / 2;



  // LEFT LIMIT

  if(x < 0){

    x = 0;

  }



  // TOP LIMIT

  if(y < 0){

    y = 0;

  }



  // RIGHT LIMIT

  if(x > rect.width - lensWidth){

    x = rect.width - lensWidth;

  }



  // BOTTOM LIMIT

  if(y > rect.height - lensHeight){

    y = rect.height - lensHeight;

  }



  zoomLens.style.left = x + "px";

  zoomLens.style.top = y + "px";

  updateZoom();

});



// =========================
// CLICK TO ZOOM IN
// =========================

zoomLens.addEventListener("click", ()=>{

  zoomLevel++;

  if(zoomLevel > 5){

    zoomLevel = 2;

  }

  updateZoom();

});



// =========================
// INITIAL IMAGE
// =========================

showImage(currentIndex);

document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

    // Open clicked one if it wasn't already open
    if (!isOpen) item.classList.add('open');
  });
});

// Change these lines at the bottom
const slider = document.getElementById('versatileSlider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const cardWidth = 280 + 24;
let sliderIndex = 0; // ← renamed from currentIndex
const totalCards = document.querySelectorAll('.versatile-card').length;
const visibleCards = 4;
const maxIndex = totalCards - visibleCards;

nextBtn.addEventListener('click', () => {
  if (sliderIndex < maxIndex) {
    sliderIndex++; // ← renamed
    slider.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
  }
});

prevBtn.addEventListener('click', () => {
  if (sliderIndex > 0) {
    sliderIndex--; // ← renamed
    slider.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
  }
});

// =========================
// STICKY HEADER
// =========================

const header = document.querySelector('header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  const headerHeight = header.offsetHeight;

  if (currentScrollY > headerHeight) {
    // scrolling down — hide
    if (currentScrollY > lastScrollY) {
      header.classList.remove('sticky-visible');
      header.classList.add('sticky-hidden');
    } 
    // scrolling up — show sticky
    else {
      header.classList.add('sticky-visible');
      header.classList.remove('sticky-hidden');
    }
  } else {
    // back at top — remove sticky entirely
    header.classList.remove('sticky-visible');
    header.classList.remove('sticky-hidden');
  }

  lastScrollY = currentScrollY;
});

// =========================
// MANUFACTURING PROCESS TABS
// =========================
document.querySelectorAll('.manprocess-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.manprocess-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// =========================
// MODAL
// =========================
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const datasheetBtn = document.querySelector('.datasheet-download');

datasheetBtn.addEventListener('click', () => {
  modalOverlay.classList.add('active');
});

modalClose.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('active');
  }
});

// =========================
// QUOTE MODAL
// =========================
const quoteModalOverlay = document.getElementById('quoteModalOverlay');
const quoteModalClose = document.getElementById('quoteModalClose');

// All "Request a Quote" buttons
document.querySelectorAll('.quote-btn, .request-demo-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    quoteModalOverlay.classList.add('active');
  });
});

quoteModalClose.addEventListener('click', () => {
  quoteModalOverlay.classList.remove('active');
});

quoteModalOverlay.addEventListener('click', (e) => {
  if (e.target === quoteModalOverlay) {
    quoteModalOverlay.classList.remove('active');
  }
});