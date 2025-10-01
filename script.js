alert("Welcome to Spotify Clone")

//initialize the variable
let songIndex = 0;
let audioElement = new Audio('Hiyare lokhimi.mp3');
let masterPlay = document.getElementById('masterPlay');
let masterSongName = document.getElementById('masterSongName');
let myProgressBar = document.getElementById('myProgressBar');
let webp = document.getElementById('webp');
let songItem = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName: "Hiyare lokhimi", filepath: "Hiyare lokhimi.mp3"},
    {songName: "bhal lage mur", filepath: "song/2.mp3"},
    {songName: "Audhore", filepath: "song/3.mp3"},
    {songName: "Bhal pabo khuju ako abar", filepath: "song/4.mp3"},
    {songName: "Priyotoma", filepath: "song/5.mp3"},
    {songName: "Tajmahal", filepath: "song/6.mp3"},
    {songName: "boroxar gungun", filepath: "song/7.mp3"},
    {songName: "Mouno Uthot", filepath: "song/8.mp3"},
    {songName: "Xenduriya", filepath: "song/9.mp3"},
    {songName: "Gaan Hoi", filepath: "song/10.mp3"},
]

//audioElement.play();

//handle play/pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
    }
})


//listen to Event
myProgressBar.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    //update seekbar
})