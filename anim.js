// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Have you ever loved? Would you go again?", time: 13 },
  { text: "Don't be down when it's over, baby, yeah", time: 19 },
  { text: "I'll be your man, oh man", time: 25 },
  { text: "Have you ever loved? Would you go again?", time: 31 },
  { text: "Don't be down when it's over, baby, yeah", time: 36 },
  { text: "I'll be your man, oh man", time: 41 },
  { text: "I'll be your man", time: 49 },
  { text: "I'll be your man", time: 57 },
  { text: "Have you ever loved? Would you go again?", time: 64 },
  { text: "Don't be down when it's over, baby, yeah", time: 68 },
  { text: "I'll be your man", time: 73 },
  { text: "I'll be your man", time: 81 },
  { text: "I'll be your man", time: 89 },
  { text: "Oh, oh, oh, oh, oh", time: 96 },
  { text: "Oh, oh, oh", time: 98 },
  { text: "Oh, oh, oh, oh, oh", time: 100 },
  { text: "Oh, oh, oh", time: 102 },
  { text: "Oh, oh, oh, oh, oh", time: 104 },
  { text: "Oh, oh, oh", time: 106 },
  { text: "Oh, oh, oh, oh, oh", time: 108 },
  { text: "Oh, oh, oh, oh, oh", time: 111 },
  { text: "Have you ever loved? Would you go again?", time: 112 },
  { text: "Don't be down when it's over, baby, yeah", time: 117 },
  { text: "I'll be your man, oh man", time: 122 },
  { text: "Oh, oh, oh, oh, oh (I'll be)", time: 129 },
  { text: "Oh, oh, oh (your man)", time: 131 },
  { text: "Oh, oh, oh, oh, oh", time: 133 },
  { text: "Oh, oh, oh", time: 135 },
  { text: "Oh, oh, oh, oh, oh (I'll be)", time: 137 },
  { text: "Oh, oh, oh (your man)", time: 139 },
  { text: "Oh, oh, oh, oh, oh", time: 141 },
  { text: "Oh, oh, oh, oh, oh", time: 143 },
   { text: "Have you ever loved? Would you go again?", time: 145 },
  { text: "Don't be down when it's over, baby, yeah", time: 149 },
  { text: "I'll be your man, oh man", time: 154 },

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 4
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);