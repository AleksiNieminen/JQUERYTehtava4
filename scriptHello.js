$(document).ready(function () {
  console.log("Yritetään hakea Hello World...");

  $.get("http://localhost:3000")
    .done(function (data) {
      console.log("Data saatu: ", data);
      $("#toPrint").text(data);
    })
    .fail(function (error) {
      console.error("Virhe haussa! Onhan node app.js käynnissä?", error);
      $("#toPrint").text("Palvelimeen ei saada yhteyttä.");
    });
});
