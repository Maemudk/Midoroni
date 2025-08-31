let slideIndex = 0;
let autoPlayInterval;

// The main function to show the slides
function showSlides() {
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  // Update slideIndex
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  
  // Remove the active class from all dots
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  // Show the current slide and add the active class to the current dot
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
  
  // Set a timeout to call this function again in 4 seconds
  autoPlayInterval = setTimeout(showSlides, 4000); // Change image every 4 seconds
}

// Function to handle manual slide change (for arrows)
function plusSlides(n) {
  clearTimeout(autoPlayInterval);
  showSlidesManual(slideIndex += n);
}

// Function to handle dot clicks
function currentSlide(n) {
  clearTimeout(autoPlayInterval);
  showSlidesManual(slideIndex = n);
}

// A helper function for manual slide changes
function showSlidesManual(n) {
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
  
  // Restart the autoplay after a manual change
  autoPlayInterval = setTimeout(showSlides, 4000);
}

// Start the slideshow when the page loads
document.addEventListener("DOMContentLoaded", () => {
    showSlides();
});