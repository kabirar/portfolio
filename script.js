// =========================================================
// Aryana Kabir portfolio: small helper (no libraries needed)
// =========================================================

// Used by cv/index.html only.
// Opens the CV as soon as Aryana_Kabir_CV.pdf exists in the main folder.
// Until then, visitors see the short message on the cv page.
var cvFile = "../Aryana_Kabir_CV.pdf";

fetch(cvFile, { method: "HEAD" })
  .then(function (response) {
    if (response.ok) {
      window.location.replace(cvFile);
    }
  })
  .catch(function () {});
