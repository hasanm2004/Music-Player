const songs = [
{
title:"Song 1",
artist:"Artist 1",
src:"song1.mp3"
},
{
title:"Song 2",
artist:"Artist 2",
src:"song2.mp3"
},
{
title:"Song 3",
artist:"Artist 3",
src:"song 3.mp3"
}
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playlist = document.getElementById("playlist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

let currentSong = 0;

function loadSong(index){
    audio.src = songs[index].src;
    title.innerText = songs[index].title;
    artist.innerText = songs[index].artist;
}

function playPause(){
    if(audio.paused){
        audio.play();
    }else{
        audio.pause();
    }
}

function nextSong(){
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
}

function prevSong(){
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
}

songs.forEach((song,index)=>{
    const li = document.createElement("li");
    li.innerText = `${song.title} - ${song.artist}`;
    li.onclick = ()=>{
        currentSong = index;
        loadSong(index);
        audio.play();
    };
    playlist.appendChild(li);
});

audio.addEventListener("timeupdate",()=>{
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input",()=>{
    audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input",()=>{
    audio.volume = volume.value;
});

loadSong(currentSong);