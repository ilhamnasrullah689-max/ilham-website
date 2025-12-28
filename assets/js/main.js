const items = document.querySelectorAll(".cycle");
let index = 0;

function rotate() {
  items.forEach(item => item.classList.remove("active"));
  items[index].classList.add("active");
  index = (index + 1) % items.length;
}

setInterval(rotate, 3000);
