(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var btn = document.getElementById("copy-email");
  var status = document.getElementById("copy-status");
  if (!btn) return;

  function say(msg) {
    status.textContent = msg;
    setTimeout(function () { status.textContent = ""; }, 3000);
  }

  btn.addEventListener("click", function () {
    var email = btn.getAttribute("data-email");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () { say("Email copied: " + email); },
        function () { say("Copy failed. Email me at " + email); }
      );
    } else {
      say("Email me at " + email);
    }
  });
})();