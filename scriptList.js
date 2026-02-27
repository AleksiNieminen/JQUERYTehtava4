//toiminnallisuus kaikkien hakua varten
//Funktio => odota kunnes latautuu
$(document).ready(function () {
  // JSON-haku "palvelimelta"  app.js = rajapinta ja JSON = tieotkanta Käsky GET
  $.getJSON("http://localhost:3000/data", function (data) {
    // Muuttuja riveille
    let taulukonRivit = "";
    // Looppi datan läpi käymiseen
    $.each(data, function (key, value) {
      taulukonRivit +=
        "<tr>" +
        "<td>" +
        //ID
        value.id +
        "</td>" +
        "<td>" +
        //NIMI
        value.nimi +
        "</td>" +
        "<td>" +
        //PUH
        value.puhelin +
        "</td>" +
        "</tr>";
    });

    // Lisätään aiemmin luotuun muuttujaan
    $("#luettelo tbody").append(taulukonRivit);
  });
});
