const follower = document.querySelector(".follower");
const box = document.querySelector(".box");
const main = document.querySelector("main");

let mouseX = 0,
  mouseY = 0;
let followerX = 0,
  followerY = 0;

main.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

function animate() {
  followerX = lerp(followerX, mouseX, 0.05);
  followerY = lerp(followerY, mouseY, 0.05);
  follower.style.left = followerX + "px";
  follower.style.top = followerY + "px";
  requestAnimationFrame(animate);
}

animate();

box.addEventListener("mouseenter", (e) => {
  follower.style.transform = "translate(-50%, -50%) scale(2.5)";
  follower.style.backgroundColor = "white";
});

box.addEventListener("mouseleave", (e) => {
  follower.style.transform = "translate(-50%, -50%) scale(1)";
  follower.style.backgroundColor = "black";
});