document.addEventListener("DOMContentLoaded", function () {

  /* ===== スムーススクロール ===== */
  const scrollLinks = document.querySelectorAll(
    'a[href^="#"]:not([href="#"])'
  );

  scrollLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const header = document.querySelector("header");
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (!header || !targetElement) return;

      const position = targetElement.offsetTop - header.offsetHeight;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    });
  });

  /* ===== トップへ戻る ===== */
  const pageTopBtn = document.getElementById("js-scrollTop");

  if (pageTopBtn) {
    pageTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* ===== フェードイン ===== */
  const fadeItems = document.querySelectorAll(".js-fadeIn");

  function fadeIn() {
    fadeItems.forEach((el) => {
      const rect = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (rect < windowHeight * 0.8) {
        el.classList.add("is-scrollIn");
      }
    });
  }

  window.addEventListener("scroll", fadeIn);
  fadeIn(); // 初期表示でもチェック
});
console.log("fadeIn", document.querySelectorAll(".js-fadeIn").length);
