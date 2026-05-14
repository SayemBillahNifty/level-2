// abstraction with interface

interface MediaPlayer {
    play(): void;
    pause(): void;
    stop(): void;

}

// implementation
class MusicPlayer implements MediaPlayer {
    play() {
        console.log("Play music")
    }
    pause() {
        console.log("Music Paused")
    }
    stop() {
        console.log("Music stopped")
    }
}

const sayemPlayer = new MusicPlayer()
sayemPlayer.pause()


// Abstraction with Abstract Class

abstract class MediaPlayer2 {
    abstract play(): void;
    abstract pause(): void;
    abstract stop(): void;
}

// implentation
class MediaPlayerChild extends MediaPlayer2 {
    play() {
        console.log("Play music")
    }
    pause() {
        console.log("Music Paused")
    }
    stop() {
        console.log("Music stopped")
    }
}

const sayemPlayer2 = new MediaPlayerChild()
sayemPlayer2.play
