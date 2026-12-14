let songs = [];
let artists = [];
let album = [];

let currentSong = "";
let currentText = "";
let currentImg = "";

document.getElementById("songButton").addEventListener("click", addSong);

function addSong(){
  document.getElementById("description").innerText = "Button clicked";
}

//document.getElementsByClassName

function keepSong(){
  currentText = document.getElementById("description").innerText;
}

function keepSongShow(){
  document.getElementById("description").innerText = currentText;
}