document.querySelectorAll(".article-share").forEach((section) => {
  const url = section.dataset.url;
  const title = section.dataset.title;

  const nativeShare = section.querySelector(".native-share");
  const copyLink = section.querySelector(".copy-link");
  const status = section.querySelector(".share-status");

  // Native sharing when supported
  if (typeof navigator.share === "function") {
    nativeShare.hidden = false;

    nativeShare.addEventListener("click", async () => {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (error.name !== "AbortError") {
          status.textContent =
            "Please use one of the other sharing options.";
        }
      }
    });
  }

  // Copy article link
  copyLink.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url);

      copyLink.textContent = "Copied!";
      status.textContent = "Article link copied.";

      setTimeout(() => {
        copyLink.textContent = "Copy link";
        status.textContent = "";
      }, 2500);

    } catch (error) {
      window.prompt("Copy this article link:", url);
    }
  });
});