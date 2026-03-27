(() => {
    const loader = document.getElementById("cut-loader");
    if (!loader) return;

    document.documentElement.classList.add("is-loading");
    document.body.classList.add("is-loading");

    setTimeout(() => loader.classList.add("play"), 120);

    const finish = () => {
    loader.classList.add("done");
    document.documentElement.classList.remove("is-loading");
    document.body.classList.remove("is-loading");
    };

    window.addEventListener("load", () => setTimeout(finish, 1600));

  // Fallback por si load tarda demasiado
    setTimeout(finish, 2800);
})();