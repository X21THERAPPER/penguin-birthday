document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    const openBtn = document.getElementById('open-card-btn');
    const closeBtn = document.getElementById('close-card-btn');
    const birthdaySong = document.getElementById('birthday-song');

    // --- Card Flip Logic ---
    openBtn.addEventListener('click', () => {
        card.classList.add('flipped');
        // Optionally start the music automatically when the card opens
        // birthdaySong.play().catch(e => console.log("Autoplay blocked:", e));
    });

    closeBtn.addEventListener('click', () => {
        card.classList.remove('flipped');
        // Stop music and videos when the card closes
        stopMusic();
        stopVideo('video1');
        stopVideo('video2');
        stopVideo('video3');
        stopVideo('video4');
    });

    // --- Music Controls (Global Scope) ---
    // These functions are called directly from the HTML buttons (onclick)
    window.playMusic = function() {
        birthdaySong.play().catch(e => console.error("Could not play music:", e));
    }

    window.pauseMusic = function() {
        birthdaySong.pause();
    }

    window.stopMusic = function() {
        birthdaySong.pause();
        birthdaySong.currentTime = 0; // Rewind to the beginning
    }
    
    // --- Video Controls (Global Scope) ---
    // These functions are called directly from the HTML buttons (onclick)
    window.playVideo = function(videoId) {
        const video = document.getElementById(videoId);
        // Pause all other videos before playing the new one
        ['video1', 'video2', 'video3'].forEach(id => {
            if (id !== videoId) {
                document.getElementById(id).pause();
            }
        });
        video.play().catch(e => console.error(`Could not play ${videoId}:`, e));
    }

    window.pauseVideo = function(videoId) {
        const video = document.getElementById(videoId);
        video.pause();
    }

    window.stopVideo = function(videoId) {
        const video = document.getElementById(videoId);
        video.pause();
        video.currentTime = 0; // Rewind to the beginning
    }

});