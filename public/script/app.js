// draged box
const contaienr = document.querySelector("#wrapper");
let parrentDrag = null;

// draged box pos
let xdistance = 0;
let ydistance = 0;

// dynamic Z index
let maxZIndex = 1;

// mouse click
document.addEventListener("mousedown", (event) => {
  parrentDrag = event.target.closest(".box");
  if (parrentDrag) {
    // add dynamic z-index
    maxZIndex++;
    parrentDrag.style.zIndex = maxZIndex;
    xdistance = event.clientX - parrentDrag.offsetLeft;
    ydistance = event.clientY - parrentDrag.offsetTop;
  }
  event.preventDefault();
});

// mouse move
document.addEventListener("mousemove", (event) => {
  if (parrentDrag) {
    // move box with mouse
    let newLeft = event.clientX - xdistance;
    let newTop = event.clientY - ydistance;

    //
    const contaienrRect = contaienr.getBoundingClientRect();
    const parrentDragRect = parrentDrag.getBoundingClientRect();

    if (newLeft < 0) {
      newLeft = 0;
    }
    if (newLeft + parrentDragRect.width > contaienrRect.width) {
      newLeft = contaienrRect.width - parrentDragRect.width;
    }

    if (newTop < 0) {
      newTop = 0;
    }
    if (newTop + parrentDragRect.height > contaienrRect.height) {
      newTop = contaienrRect.height - parrentDragRect.height;
    }

    parrentDrag.style.left = newLeft + "px";
    parrentDrag.style.top = newTop + "px";
  }
  event.preventDefault();
});

// mouse drop
window.addEventListener("mouseup", (event) => {
  if (parrentDrag) {
    // drop box
    parrentDrag = null;
  }
});
