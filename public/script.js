let songs = [];
let artists = [];
let album = [];

document.getElementById("songButton").addEventListener("click", addSong);

function addSong(){
  document.getElementById("description").innerText = "Button clicked";
}