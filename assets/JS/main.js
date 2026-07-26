document.addEventListener("DOMContentLoaded", () => {

  const menuButton =
    document.querySelector(".menu-button");

  const navigation =
    document.querySelector(".header__nav");

  const navigationLinks =
    document.querySelectorAll(".header__nav a");


  if (!menuButton || !navigation) {
    return;
  }


  menuButton.addEventListener("click", () => {

    const isOpen =
      menuButton.classList.toggle("is-open");

    navigation.classList.toggle(
      "is-open",
      isOpen
    );

    document.body.classList.toggle(
      "is-menu-open",
      isOpen
    );

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen
        ? "メニューを閉じる"
        : "メニューを開く"
    );

  });


  navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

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

    });

  });

});