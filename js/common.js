document.addEventListener("DOMContentLoaded", function () {
	/* ここから記述します。*/
let nav= document.querySelector("header");
let btn = document.querySelector(".header__toggleBtn");
let mask = document.querySelector(".header__mask");

// 要素が無ければ処理しない
if (!nav || !btn || !mask) return;

  // メニュー開閉
btn.addEventListener("click", function () {
    nav.classList.toggle("js-open");
});

  // マスククリックで閉じる
mask.addEventListener("click", function () {
    nav.classList.remove("js-open");
});

});
