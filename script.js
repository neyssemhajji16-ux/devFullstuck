let messageIndex = 0;
let envelopeOpened = false;

const messages = [
  "No",
  "Are you sure? 😳",
  "Think again 🤨",
  "Pleaseee 🥺",
  "Last chance 😭",
  "Really? 😢",
  "I'll be sad 😞",
  "Okay fine... 😔"
];

// Initialize floating hearts
function createFloatingHearts() {
  const heartsContainer = document.querySelector('.hearts-container');
  const heartCount = 20;
  
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.classList.add('heart');
    
    // Random position
    const left = Math.random() * 100;
    const size = Math.random() * 20 + 15;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;
    
    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;
    
    heartsContainer.appendChild(heart);
  }
}

// Envelope animation
function openEnvelope() {
  if (!envelopeOpened) {
    const envelope = document.querySelector('.envelope');
    const heartbeatSound = document.getElementById('heartbeat-sound');
    
    envelope.classList.add('open');
    envelopeOpened = true;
    
    // Play heartbeat sound
    heartbeatSound.volume = 0.3;
    heartbeatSound.play().catch(e => console.log("Audio play failed:", e));
    
    // Create some initial confetti
    createConfetti(50);
  }
}

// Confetti effect
function createConfetti(count) {
  const colors = ['#ff4081', '#ffeb3b', '#4caf50', '#2196f3', '#9c27b0'];
  const container = document.querySelector('.confetti-container') || document.body;
  
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    
    // Random properties
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const size = Math.random() * 10 + 5;
    const shape = Math.random() > 0.5 ? 'circle' : 'rectangle';
    
    confetti.style.left = `${left}%`;
    confetti.style.backgroundColor = color;
    confetti.style.width = `${size}px`;
    confetti.style.height = shape === 'circle' ? `${size}px` : `${size/2}px`;
    confetti.style.borderRadius = shape === 'circle' ? '50%' : '0';
    
    // Animation
    const animation = confetti.animate([
      { opacity: 1, transform: `translateY(-100px) rotate(0deg)` },
      { opacity: 1, transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)` }
    ], {
      duration: Math.random() * 3000 + 2000,
      easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
    });
    
    // Remove after animation
    animation.onfinish = () => confetti.remove();
    
    container.appendChild(confetti);
  }
}

// Handle No button click
function handleNoClick() {
  const noButton = document.querySelector('.no-button');
  const yesButton = document.querySelector('.yes-button');
  
  // Change message
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;
  
  // Increase Yes button size
  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  const newSize = Math.min(currentSize * 1.3, 50); // Cap at 50px
  yesButton.style.fontSize = `${newSize}px`;
  
  // Move No button randomly
  const maxX = window.innerWidth - noButton.offsetWidth - 50;
  const maxY = window.innerHeight - noButton.offsetHeight - 50;
  const randomX = Math.max(50, Math.random() * maxX);
  const randomY = Math.max(50, Math.random() * maxY);
  
  noButton.style.position = 'fixed';
  noButton.style.left = `${randomX}px`;
  noButton.style.top = `${randomY}px`;
  
  // Add sad confetti
  createConfetti(20);
  
  // Play sound if available
  const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-cartoon-trick-or-treat-boo-689.mp3');
  audio.volume = 0.3;
  audio.play().catch(e => console.log("Sound error:", e));
}

// Handle Yes button click
function handleYesClick() {
  // Create massive confetti explosion
  createConfetti(500);
  
  // Play celebration sound
  const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3');
  audio.volume = 0.5;
  audio.play().catch(e => console.log("Sound error:", e));
  
  // Animate Yes button
  const yesButton = document.querySelector('.yes-button');
  yesButton.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.5)' },
    { transform: 'scale(1)' }
  ], {
    duration: 1000,
    iterations: 3
  });
  
  // Wait a bit then redirect
  setTimeout(() => {
    window.location.href = "yes.html";
  }, 2000);
}

// Make No button run away on hover
document.addEventListener('DOMContentLoaded', function() {
  createFloatingHearts();
  
  const noButton = document.querySelector('.no-button');
  if (noButton) {
    noButton.addEventListener('mouseover', function() {
      if (messageIndex > 0) { // Only move if already clicked at least once
        const maxX = window.innerWidth - this.offsetWidth - 50;
        const maxY = window.innerHeight - this.offsetHeight - 50;
        const randomX = Math.max(50, Math.random() * maxX);
        const randomY = Math.max(50, Math.random() * maxY);
        
        this.style.transition = 'left 0.5s, top 0.5s';
        this.style.left = `${randomX}px`;
        this.style.top = `${randomY}px`;
      }
    });
  }
  
  // Auto-open envelope after 2 seconds
  setTimeout(openEnvelope, 2000);
});