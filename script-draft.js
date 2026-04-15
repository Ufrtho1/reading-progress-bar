"use strict";
// takze mame listu ktera roste podle scrollu, kdyz dojedu na footer tak ma lista 100% plny Bar, kdyz jsem nahore tak ma 0%, roste se scrolem

// promenne
const endEl = document.querySelector(".end");
const text = document.querySelector(".text-field");
const readingBar = document.querySelector(".reading-bar");

/*

// kdy se ma observer zpouštět
const growingBar = function (entries) {
  //   console.log(entries[0]);
  console.log(entries[0].boundingClientRect);
  console.log(window.innerHeight);

  const num =
    Math.round(entries[0].boundingClientRect.bottom) - window.innerHeight;
  console.log(num);

  readingBar.style.width = `${num}%`;
};

// Observer
const readingBarObserver = new IntersectionObserver(growingBar, {
  root: null,
  threshold: 0.1,
});

// console.log(readingBarObserver);
// jakou hodnotu observer sleduje
// readingBar.classList.add("hidden");
readingBar.style.width = "0%";
readingBarObserver.observe(endEl);
*/

// console.log(endEl.getBoundingClientRect());
// const end = endEl.getBoundingClientRect();

// readingBar.style.width = "0%";
window.addEventListener("scroll", function () {
  if (this.scrollY) {
    // window.scrollY = kolik pixelů jsi přescrolloval od vrchu (mění se při scrollu)

    // document.body.scrollHeight = celková výška stránky (fixní, nemění se)

    // window.innerHeight = výška viewportu — okno prohlížeče (fixní, nemění se)

    console.log(
      (this.scrollY / (document.body.scrollHeight - this.innerHeight)) * 100,
    );
    readingBar.style.width = `${(this.scrollY / (document.body.scrollHeight - this.innerHeight)) * 100}%`;
  }
});
