const logo = document.getElementById("logo");
const viewport = document.querySelector(".viewport");
const toggleBtn = document.getElementById("toggle-btn");
const colorBtn = document.getElementById("color-btn");  
const stats = document.getElementById("stats");
let posX = 50;
let posY = 50;
let velX = 2;
let velY = 2;
let hits = 0;
let isRunning = true;  
const palette = [
  "#2f6f55",
  "#2f526f",
  "#6f2f55",
  "#6f552f",
  "#552f6f",
  "#2f6f66"  
];
function changeLogoColor() {
  const currentColor = logo.style.backgroundColor;
  let nextColor = palette[Math.floor(Math.random() * palette.length)];
  while (nextColor === currentColor) {
    nextColor = palette[Math.floor(Math.random() * palette.length)];
  }  
  logo.style.backgroundColor = nextColor;
}
function update() {
  if (!isRunning) {
    return;
  }
  const rect = logo.getBoundingClientRect();  
  const parentRect = viewport.getBoundingClientRect();
  const maxX = parentRect.width - rect.width;
  const maxY = parentRect.height - rect.height;
  posX += velX;
  posY += velY;
  let collided = false;
  if (posX <= 0) {  
    posX = 0;
    velX = -velX;
    collided = true;
  } else if (posX >= maxX) {
    posX = maxX;
    velX = -velX;
    collided = true;  
  }
  if (posY <= 0) {
    posY = 0;
    velY = -velY;
    collided = true;
  } else if (posY >= maxY) {
    posY = maxY;  
    velY = -velY;
    collided = true;
  }
  if (collided) {
    hits += 1;
    stats.textContent = "hits: " + hits;
    changeLogoColor();  
  }
  logo.style.left = posX + "px";
  logo.style.top = posY + "px";
  requestAnimationFrame(update);
}
toggleBtn.addEventListener("click", () => {
  isRunning = !isRunning;  
  toggleBtn.textContent = isRunning ? "pause" : "resume";
  if (isRunning) {
    requestAnimationFrame(update);
  }
});
colorBtn.addEventListener("click", () => {
  changeLogoColor();  
});
window.addEventListener("load", () => {
  posX = Math.random() * (viewport.clientWidth - logo.clientWidth);
  posY = Math.random() * (viewport.clientHeight - logo.clientHeight);
  changeLogoColor();
  requestAnimationFrame(update);
});  


