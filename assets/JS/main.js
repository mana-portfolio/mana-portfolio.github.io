document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");
  const navigation = document.querySelector(".header__nav");
  const navigationLinks = document.querySelectorAll(
    ".header__nav a"
  );

  if (!menuButton || !navigation) {
    return;
  }

  const closeMenu = () => {
    menuButton.classList.remove("is-open");
    navigation.classList.remove("is-open");
    document.body.classList.remove("is-menu-open");

    menuButton.setAttribute(
      "aria-expanded",
      "false"
    );

    menuButton.setAttribute(
      "aria-label",
      "メニューを開く"
    );
  };


  const openMenu = () => {
    menuButton.classList.add("is-open");
    navigation.classList.add("is-open");
    document.body.classList.add("is-menu-open");

    menuButton.setAttribute(
      "aria-expanded",
      "true"
    );

    menuButton.setAttribute(
      "aria-label",
      "メニューを閉じる"
    );
  };


  menuButton.addEventListener("click", () => {
    const isOpen =
      menuButton.classList.contains("is-open");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });


  /* メニュー項目を押したら閉じる */
  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });


  /* ESCキーでも閉じる */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
});