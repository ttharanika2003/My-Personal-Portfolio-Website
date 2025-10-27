document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // remove active class from all nav-links
    document
      .querySelectorAll(".nav-link")
      .forEach((nav) => nav.classList.remove("active"));
    this.classList.add("active");

    // hide all sections
    document
      .querySelectorAll(".section")
      .forEach((sec) => sec.classList.remove("active"));

    // show target section
    let target = this.getAttribute("data-target");
    document.getElementById(target).classList.add("active");
  });
});
