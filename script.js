"use strict";

// proměnné
const endEl = document.querySelector(".end");
const text = document.querySelector(".text-field");
const readingBar = document.querySelector(".reading-bar");

// scroll event
window.addEventListener("scroll", function () {
  if (this.scrollY) {
    console.log(
      (this.scrollY / (document.body.scrollHeight - this.innerHeight)) * 100,
    );
    readingBar.style.width = `${(this.scrollY / (document.body.scrollHeight - this.innerHeight)) * 100}%`;
  }
});
