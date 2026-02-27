//toiminallisuus yksittäistä hakua varten
//Funktio ja odotetaan erttä valmis
$(document).ready(function () {
  //Toteutetaan kun painetaan nappia
  $('[name="submit"]').click(function () {
    //tallentaa muuttujaan nimi joka tekstilaatikossa
    let haettavaNimi = $("#nimi").val();
    // Kutsutaan rajapintaa, annetaan myös nimi Käsky GET
    $.getJSON("http://localhost:3000/data/" + haettavaNimi, function (person) {
      //Jos palautta personin niin...
      if (person) {
        $("#puhelin").val(person.puhelin);
      }
      //Jos ei palauta niin siinä tapauksessa...
      else {
        alert(
          "Henkilöä ei löytynyt! Muista olla tarkka isojen alkukirjainten kanssa.",
        );
      }
    });
  });
});
