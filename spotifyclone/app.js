// Sample song data. Add more songs here as needed.
const songs = [
    {
        title: "In My Feelings",
        artist: "Post Malone",
        coverPath: "https://placehold.co/150x150/555/fff?text=Feelings",
        filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        coverPath: "https://placehold.co/150x150/666/fff?text=Blinding",
        filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Someone You Loved",
        artist: "Lewis Capaldi",
        coverPath: "https://placehold.co/150x150/777/fff?text=Loved",
        filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Shape of You",
        artist: "Ed Sheeran",
        coverPath: "https://placehold.co/150x150/888/fff?text=Shape",
        filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Uptown Funk",
        artist: "Mark Ronson ft. Bruno Mars",
        coverPath: "https://placehold.co/150x150/999/fff?text=Uptown",
        filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
];

// Get all the necessary DOM elements
const songListElement = document.getElementById('songList');
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const previousBtn = document.getElementById('previous-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const playerSongName = document.getElementById('player-song-name');
const playerArtistName = document.getElementById('player-artist-name');
const playerCover = document.getElementById('player-cover');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');

// Create an Audio object to handle playback
let audioElement = new Audio();
let currentSongIndex = 0;
let isPlaying = false;

// Function to format time in minutes and seconds (e.g., 2:30)
const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
};

// Function to load and play a song
const playSong = (index) => {
    currentSongIndex = index;
    const song = songs[currentSongIndex];
    audioElement.src = song.filePath;
    playerSongName.textContent = song.title;
    playerArtistName.textContent = song.artist;
    playerCover.src = song.coverPath;
    progressBar.value = 0;

    // Wait for the audio to be ready before playing and getting duration
    audioElement.addEventListener('canplaythrough', () => {
        if (isPlaying) {
            audioElement.play();
        }
        if (!isNaN(audioElement.duration)) {
            totalTimeEl.textContent = formatTime(audioElement.duration);
        }
    }, { once: true });
    
    if (isPlaying) {
        audioElement.play();
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-pause');
    } else {
        playIcon.classList.add('fa-play');
        playIcon.classList.remove('fa-pause');
    }
};

// Populate the song list in the main content area
const populateSongList = () => {
    songListElement.innerHTML = '';
    songs.forEach((song, index) => {
        const songCard = document.createElement('div');
        songCard.classList.add('song-card');
        songCard.innerHTML = `
            <img src="${song.coverPath}" alt="${song.title} cover">
            <h4 class="song-title">${song.title}</h4>
            <p class="artist-name">${song.artist}</p>
        `;
        songCard.addEventListener('click', () => {
            if (currentSongIndex === index && isPlaying) {
                audioElement.pause();
                isPlaying = false;
                playIcon.classList.remove('fa-pause');
                playIcon.classList.add('fa-play');
            } else {
                isPlaying = true;
                playSong(index);
            }
        });
        songListElement.appendChild(songCard);
    });
};

// Event listener for the main play/pause button
playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        audioElement.pause();
        playIcon.classList.remove('fa-pause');
        playIcon.classList.add('fa-play');
    } else {
        audioElement.play();
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-pause');
    }
    isPlaying = !isPlaying;
});

// Event listener for the previous button
previousBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(currentSongIndex);
});

// Event listener for the next button
nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
});

// Update the progress bar as the song plays
audioElement.addEventListener('timeupdate', () => {
    if (!isNaN(audioElement.duration)) {
        const progress = (audioElement.currentTime / audioElement.duration) * 100;
        progressBar.value = progress;
        currentTimeEl.textContent = formatTime(audioElement.currentTime);
    }
});

// Seek the song when the progress bar is changed
progressBar.addEventListener('change', () => {
    const seekTime = (progressBar.value / 100) * audioElement.duration;
    audioElement.currentTime = seekTime;
});

// Update volume when the volume bar is changed
volumeBar.addEventListener('change', () => {
    audioElement.volume = volumeBar.value;
});

// Auto-play the next song when the current one ends
audioElement.addEventListener('ended', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
});

// Initial setup on page load
document.addEventListener('DOMContentLoaded', () => {
    populateSongList();
    // Load the first song initially
    playSong(currentSongIndex);
});
