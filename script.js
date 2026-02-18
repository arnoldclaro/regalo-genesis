function startExperience() {
    // 1. Ocultar pantalla de intro
    const intro = document.getElementById('intro-screen');
    intro.style.opacity = '0';
    setTimeout(() => { intro.style.display = 'none'; }, 1000);

    // 2. Mostrar contenido principal
    const main = document.getElementById('main-content');
    main.classList.remove('hidden');
    main.classList.add('fade-in');

    // 3. Reproducir música
    const song = document.getElementById('song');
    song.volume = 0.5;
    song.play().catch(e => console.log("Error de audio:", e));

    // 4. Aclarar un poco el video de fondo
    document.getElementById('bg-video').style.filter = "blur(4px) brightness(0.6)";
}