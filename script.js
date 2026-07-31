(function () {
  var fallback = document.getElementById("form-fallback");
  var frame = document.getElementById("tally-frame");
  var fallbackButton = document.getElementById("fallback-button");
  var presetPreview = document.getElementById("preset-preview");
  var presetButtons = Array.prototype.slice.call(
    document.querySelectorAll(".preset-button")
  );

  var config = window.LAZYIPO_CONFIG || {};
  var tallyUrl = (config.tallyFormUrl || "").trim();

  presetButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      presetButtons.forEach(function (item) {
        item.classList.remove("is-active");
      });
      button.classList.add("is-active");
      if (presetPreview) {
        presetPreview.value = button.dataset.preset || "Lazy";
      }
    });
  });

  if (tallyUrl && tallyUrl.indexOf("REPLACE_ME") === -1) {
    var separator = tallyUrl.indexOf("?") === -1 ? "?" : "&";
    frame.src =
      tallyUrl +
      separator +
      "transparentBackground=1&hideTitle=1&alignLeft=1&dynamicHeight=1";
    frame.style.display = "block";
    fallback.style.display = "none";

    var script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.onload = function () {
      if (window.Tally) {
        window.Tally.loadEmbeds();
      }
    };
    document.body.appendChild(script);
  }

  fallbackButton.addEventListener("click", function () {
    if (tallyUrl && tallyUrl.indexOf("REPLACE_ME") === -1) {
      window.location.href = tallyUrl;
      return;
    }
    window.alert("Add your Tally form URL in config.js to connect signups.");
  });
})();
