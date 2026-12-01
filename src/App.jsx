import Reveal from './Reveal';
import { useRef, useState } from 'react';
import './App.css';
import ScratchCard from './ScratchCard';
import Countdown from './Countdown';
import Functions from './Functions';
import Venue from './Venue';
import ThankYou from './ThankYou';

function App() {
const audioRef = useRef(null);

const [isMusicPlaying, setIsMusicPlaying] = useState(false);
const [showInvitation, setShowInvitation] = useState(false);
const [dateRevealed, setDateRevealed] = useState(false);
const [isOpening, setIsOpening] = useState(false);
const [showFirstPageText, setShowFirstPageText] = useState(false);

// const startVideo = async () => {
//   try {
//     await videoRef.current.play();
//     setIsPlaying(true);
//   } catch (error) {
//     console.error('Video could not start:', error);
//   }
// };

const startCurtainOpening = () => {
  if (isOpening) return;

  // Start music immediately on the user's tap
  if (audioRef.current) {
    audioRef.current.volume = 0.60;
    audioRef.current.currentTime = 0;

    const playPromise = audioRef.current.play();

    if (playPromise) {
      playPromise
        .then(() => setIsMusicPlaying(true))
        .catch((error) => {
          console.error('Music playback failed:', error);
          setIsMusicPlaying(false);
        });
    }
  }

  // Start curtain animation on the same tap
  setIsOpening(true);

  // Remove curtain overlay after animation
 setTimeout(() => {
  setShowInvitation(true);
  setShowFirstPageText(true);
}, 3450);
};

const toggleMusic = () => {
  if (!audioRef.current) return;

  if (audioRef.current.paused) {
    audioRef.current.play()
      .then(() => setIsMusicPlaying(true))
      .catch((error) => {
        console.error('Music could not resume:', error);
      });
  } else {
    audioRef.current.pause();
    setIsMusicPlaying(false);
  }
};

// const handleVideoEnd = () => {
//   setIsPlaying(false);
//   setShowInvitation(true);

//   if (audioRef.current) {
//     audioRef.current.volume = 0.35;

//     audioRef.current.play()
//       .then(() => setIsMusicPlaying(true))
//       .catch((error) => {
//         console.error('Background music could not start:', error);
//         setIsMusicPlaying(false);
//       });
//   }
// };

  return (
    <main className="wedding-site">

      <audio
  ref={audioRef}
  src="/hijre mohabbat.mp3"
  loop
  preload="auto"
/>

<div className={`invitation-pages ${isOpening ? 'is-opening' : ''} ${showFirstPageText ? 'text-animation-start' : ''}`}>
  

  {/* PAGE 1 - GRAND INVITATION */}
  <section className="invitation-page">

    <img
      src="/first-page-bg.png"
      alt=""
      className="invitation-bg-image"
    />


<Reveal className="invitation-content">

  <p className="bismillah reveal-item">
    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
  </p>

  <span className="top-ornament reveal-item">✧ ❀ ✧</span>

  <p className="invitation-subtitle reveal-item">
    TOGETHER WITH THEIR FAMILIES
  </p>

  <h1 className="invitation-names">
    <span className="person-name reveal-item">
      Hamza Hayyan
    </span>

<span className="parent-name reveal-item">
  Son of Afzal Javaid &
  <br />
 Fatima Naeema
</span>

    <span className="ampersand reveal-item">&</span>

    <span className="person-name2 reveal-item">
      Alina Iqbal
    </span>

<span className="parent-name reveal-item">
  Daughter of Iqbal Ahmed (Late) &
  <br />
 Fatima Samina Iqbal
</span>
  </h1>

  <p className="invitation-description reveal-item">
    REQUEST THE PLEASURE
    <br />
    OF YOUR COMPANY
  </p>

  <span className="bottom-ornament reveal-item">
    ❧ ❀ ❧
  </span>

</Reveal>

<div className="scroll-indicator">
  <span className="reveal-item">
    SCROLL TO EXPLORE
  </span>
  <span className="scroll-arrow reveal-item">
    ⌄
  </span>
</div>
  </section>


  {/* PAGE 2 - THE COUPLE */}
  <section className="couple-page">

    <Reveal className="couple-paper">

      <h2>The Couple</h2>

     

<div className="couple-photos">


<svg className="arch-definitions" aria-hidden="true">
  <defs>
    <clipPath id="portraitArch" clipPathUnits="objectBoundingBox">
      <path d="
        M 0.5 0
        C 0.58 0.025, 0.63 0.075, 0.70 0.13
        C 0.86 0.23, 0.96 0.36, 0.98 0.52
        L 1 1
        L 0 1
        L 0.02 0.52
        C 0.04 0.36, 0.14 0.23, 0.30 0.13
        C 0.37 0.075, 0.42 0.025, 0.5 0
        Z
      "/>
    </clipPath>
  </defs>
</svg>


  <div className="portrait-image groom-image">
    <img src="/groom.jpg" alt="Groom" />
  </div>

  <div className="portrait-image bride-image">
    <img src="/bride.jpg" alt="Bride" />
  </div>

  <img
    src="/couple-frames.png"
    className="couple-frame-overlay"
    alt=""
  />

</div>



      <div className="couple-names">
        <span>Hamza</span>
        <span className="couple-ampersand">&</span>
        <span>Alina</span>
      </div>

      <div className="story-heading">
        <span></span>
        <h3>Our Story</h3>
        <span></span>
      </div>

      <p className="couple-story">
        What began as a simple conversation soon
        turned into a journey of faith, friendship
        and love, guided by His mercy.
      </p>

      <div className="story-ornament">✧ ❀ ✧</div>

    </Reveal>

  </section>


{/* PAGE 3 - FORMAL INVITATION */}


<section className="formal-invitation">

  <Reveal className="formal-content">

    <h2>You are Invited</h2>

    <p className="formal-blessing">
      With the blessings of
      <br />
      Almighty Allah,
    </p>

    <p className="formal-message">
      Together with their families,
      <br />
      we request the pleasure of
      <br />
      your company to celebrate
      <br />
      the Shalima of
    </p>

    <h3 className="formal-names">
      Hamza Hayyan
      <br />
      <span>&</span>
      <br />
      Alina Iqbal
    </h3>

<span className="parent-name reveal-item">
  Son of Afzal Javaid &
  <br />
 Fatima Naeema
</span>
<span className="parent-name reveal-item">
  Daughter of Iqbal Ahmed (Late) &
  <br />
 Fatima Samina Iqbal
</span>

  </Reveal>

</section>



{/* PAGE 4 - DATE REVEAL & COUNTDOWN */}

<section className={`date-reveal-page ${dateRevealed ? 'date-revealed' : ''}`}>

  <Reveal className="date-heading">
    <h2>
      Discover Our
      <br />
      Wedding Date
    </h2>

    <p className="scratch-hint">
      Scratch to Reveal
    </p>
  </Reveal>

  <ScratchCard
    onReveal={() => setDateRevealed(true)}
  />

  {dateRevealed && (
    <div className="countdown-section">
      <Countdown />
    </div>
  )}

{dateRevealed && (
  <div className="petal-rain" aria-hidden="true">
    {Array.from({ length: 20 }, (_, i) => (
      <span
        className="hibiscus-petal"
        key={i}
        style={{
          left: `${(i * 37) % 100}%`,
          animationDelay: `${(i % 12) * 0.22}s`,
          animationDuration: `${4 + (i % 5) * 0.8}s`,
          '--drift': `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 15)}px`,
          '--rotation': `${i * 47}deg`
        }}
      />
    ))}
  </div>
)}

</section>



{/* PAGE 6 - OTHER FUNCTIONS */}
<Functions />

{/* PAGE 8 - VENUE & LOCATION */}
<Venue />
{/* FINAL PAGE - THANK YOU */}
<ThankYou />
</div>

{!showInvitation && (
  <section className={`opening-screen ${isOpening ? 'is-opening' : ''}`}>

    <img
      src="/first-page-bg.png"
      alt=""
      className="opening-background"
    />

    <div className="opening-curtain curtain-left">
      <div className="curtain-art"></div>
    </div>

    <div className="opening-curtain curtain-right">
      <div className="curtain-art"></div>
    </div>

    <div className="opening-darkness"></div>

    {!isOpening && (
      <button
        className="tap-overlay"
        onClick={startCurtainOpening}
      >
        <span className="tap-text">TAP TO OPEN</span>
        <span className="tap-decoration">✦</span>
      </button>
    )}

  </section>
)}
      <button
  className="music-toggle"
  onClick={toggleMusic}
  aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
>
  {isMusicPlaying ? '♫' : '♪'}
</button>

    </main>
  );
}

export default App;

