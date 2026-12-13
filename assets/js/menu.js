(function () {
  var button = document.querySelector(".menu-toggle");
  var menu = document.getElementById("main-menu");
  if (!button || !menu) {
    return;
  }

  function setOpen(open) {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.textContent = open ? "Close menu" : "Menu";
    menu.classList.toggle("is-open", open);
    if (!open) {
      menu.querySelectorAll("details[open]").forEach(function (item) {
        item.open = false;
      });
    }
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
      return;
    }
    var openDetails = menu.querySelectorAll("details[open]");
    if (openDetails.length) {
      openDetails.forEach(function (item) {
        item.open = false;
      });
      var summary = openDetails[0].querySelector("summary");
      if (summary) {
        summary.focus();
      }
      return;
    }
    if (button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
})();
