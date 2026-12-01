/* =====================================================================
   I TUOI LAVORI: e' l'unico file da toccare per aggiungere o cambiare progetti.

   COME AGGIUNGERNE UNO
   1. Copia un blocco { ... }, incollalo in fondo alla lista (prima della parentesi quadra finale)
      e ricordati la virgola tra un blocco e l'altro.
   2. Metti la copertina in Desktop/works/ (immagine ORIZZONTALE 3:2, per esempio 1500x1000 px).
   3. Ricarica la pagina. Ne servono almeno 3 perche' la ruota giri bene.

   CAMPI
   title        nome del progetto
   year         anno o stato ("2026", "In progress")
   description  frase breve mostrata accanto alla ruota
   cover        percorso della copertina della scheda
   color        colore della scheda finche' la copertina non c'e'
   details      (facoltativo) testo della pagina del progetto: ogni voce e' un paragrafo
   tags         (facoltativo) etichette, per esempio ["D3.js", "UI/UX"]
   images       (facoltativo) immagini grandi della pagina del progetto
   link         (facoltativo) sito del progetto: compare il pulsante "Visit project"
   open         (facoltativo) solo per i primi tre lavori, che usano le vecchie finestre

   Se un lavoro non ha details, images, link ne' open, la scheda mostra "Coming soon".
   ===================================================================== */
window.WORKS = [
  {
    title: 'Exerplaza',
    year: '2026',
    description: 'Interface redesign and rebranding of a learning analytics platform.',
    cover: 'Desktop/works/exerplaza.jpg',
    color: '#1C2A3A',
    open: 'exerplaza-trigger'
  },
  {
    title: 'Dungeon crawler',
    year: '2025',
    description: 'ASCII map and Pokémon-style combat, a team project built in C++.',
    cover: 'Desktop/works/dungeon-crawler.jpg',
    color: '#1C1E1C',
    open: 'dnd-trigger',
    // Il Dungeon crawler si apre come uno schermo Windows 98: details = testo del file .txt, shots = screenshot nella cartella
    banner: 'ascii-title.png',
    details: [
      'Together with a team, I programmed a video game for a project as part of the Software Engineering exam.',
      'The game is a "simple" dungeon crawler, where the map is made entirely of ASCII characters, while encounters transition into a Pokémon-style combat screen.',
      'The project lasted 6 months, during which I worked closely with C++ and learned to generate images using artificial intelligence—a necessary choice given the short development timeframe.',
      'The game is not for sale, but the source code and documentation can still be fully viewed at the attached repository.',
      '*Only backgrounds and character sprites were generated using AI software.'
    ],
    shots: [
      { src: 'ded/primapagina.png', caption: 'First Page of the booklet' },
      { src: 'ded/combattimento.png', caption: 'Pokemon-Style Combat Engagement' },
      { src: 'ded/main menu.png', caption: 'Map and Main Menu' },
      { src: 'ded/Game Over.png', caption: 'Game Over Screen' },
      { src: 'ded/image (21).png', caption: 'Yes that is an actual enemy, an easter egg from Team Fortress 2' },
      { src: 'ded/creazione_personaggio.png', caption: 'The character creation screen' }
    ]
  },
  {
    title: 'Personal projects',
    year: 'Ongoing',
    description: 'Artworks and fan-made experiments.',
    cover: 'Desktop/works/personal-projects.jpg',
    color: '#3B6E4B',
    open: 'folder-trigger'
  },
  {
    title: "Eleonora's Frassoni personal website",
    year: 'In progress',
    description: 'A calm, editorial personal website designed with natural motion and balanced typography.',
    cover: 'Desktop/works/eleonora-cover.jpg',
    color: '#2A332A',
    bgImage: 'Desktop/works/Poster Home.webp',
    heroTitle: 'Eleonora Frassoni',
    heroSubtitle: 'personal website',
    heroText:'A calm, editorial personal website built as a custom child theme (ele-child on GeneratePress) featuring an adaptive header over fullscreen video sections, a clinical pathways grid, and locally hosted Playfair Display typography for optimal readability and zero external font requests. Engineered for strict healthcare GDPR compliance with technical-only cookies, custom Privacy & Cookie policies, and ready for deployment on Linux hosting.',
    link: '', // lascia vuoto finché è in manutenzione; appena metti l'URL diventa cliccabile "Visit website"
    customLayout: 'eleonora'
  }

  /* ESEMPIO DI NUOVO LAVORO (togli i simboli di commento e la virgola dopo il blocco precedente):
  ,{
    title: 'Nome del progetto',
    year: '2027',
    description: 'Una frase che racconta il progetto.',
    cover: 'Desktop/works/nome-progetto.jpg',
    color: '#244631',
    details: ['Primo paragrafo della pagina del progetto.', 'Secondo paragrafo.'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    images: ['Desktop/works/nome-progetto-1.jpg', 'Desktop/works/nome-progetto-2.jpg'],
    link: 'https://www.sito-del-progetto.it'
  }
  */
];


/* =====================================================================
   LA LAVAGNA DI EXERPLAZA: i fogli appesi con i magneti rossi
   Ogni voce e' un foglio. Per aggiungerne uno copia un blocco { ... } e cambia i valori.
   src       immagine, GIF o video (.mp4 / .webm: partono da soli, in loop, muti)
   caption   scritta sotto il foglio
   w         larghezza del foglio (es. '34vw': si adatta allo schermo)
   paper     'white' (default) oppure 'black' per i loghi chiari
   logo      true se e' un logo (per lo zoom con sfondo)
   rot       (facoltativo) inclinazione in gradi, es. -2
   magnet    (facoltativo) dove sta il magnete sul bordo alto, in %, es. 50
   dy        (facoltativo) spostamento verticale, es. '2vw'
   ===================================================================== */
window.EXERPLAZA_BOARD = [
  { src: 'Exerplaza/ExerPlaza_logo_final.png', caption: 'Logo, light mode', paper: 'white', w: '17vw', logo: true },
  { src: 'Exerplaza/ExerPlaza_logo_final_DARK.png', caption: 'Logo, dark mode', paper: 'black', w: '17vw', logo: true },
  { src: 'Exerplaza/toggle_tema_chiaro_scuro.gif', caption: 'Dark Mode/Clear mode toggle button', w: '20vw' },
  { src: 'Exerplaza/cartella_che_si_apre.gif', caption: 'Opening folder animation', w: '20vw' },
  { src: 'Exerplaza/barra_progresso.gif', caption: 'Exerplaza, Demo progress bar to simulate the progress', w: '15vw' },
  { src: 'Exerplaza/menu_laterale.gif', caption: 'Sidebar menu animation', w: '10vw' },
  { src: 'Exerplaza/Immagine 2026-04-23 142814.png', caption: 'Before my rework', w: '15vw' },
];