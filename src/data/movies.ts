import { Movie, Character, Milestone } from '../types';

export const MOVIES: Movie[] = [
  {
    id: 'okkadu',
    title: 'Okkadu',
    year: 2003,
    director: 'Gunasekhar',
    boxOffice: '₹32 Crore',
    tagline: 'A Game of Love and War',
    synopsis: 'A Kabaddi player rescues a young woman from a faction leader who wants to marry her against her will, taking her to his home city and hiding her in his house.',
    theme: {
      base: 'from-orange-950 to-black',
      accent: 'text-orange-500',
      surface: 'bg-orange-900/80',
      frameStyle: 'rustic-stone',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BYTM1M2UxNDgtMjc2OS00ODA0LTk3NjQtYzgzMGJiOWYyYTAzXkEyXkFqcGdeQXVyMTY4MjU1NjM4._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80',
    trailerId: 'QorK4lOSbPA',
    teaserId: 'QorK4lOSbPA',
    cast: ['Mahesh Babu', 'Bhumika Chawla', 'Prakash Raj'],
    gallery: [
      { id: 'ok1', url: 'https://images.unsplash.com/photo-1549488344-c28ee9d494eb?auto=format&fit=crop&q=80', alt: 'Charminar' },
      { id: 'ok2', url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80', alt: 'Action Phase' },
    ]
  },
  {
    id: 'athadu',
    title: 'Athadu',
    year: 2005,
    director: 'Trivikram Srinivas',
    boxOffice: '₹35 Crore',
    tagline: 'He is the truth..',
    synopsis: 'A professional assassin is hired to fake an assassination but is framed for murder. He assumes the identity of a dead man and takes refuge in his village.',
    theme: {
      base: 'from-slate-900 to-black',
      accent: 'text-blue-400',
      surface: 'bg-slate-800/80',
      frameStyle: 'corporate-glass',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzU5YmY2NzQtZTVhZS00ZDQyLWI1YTQtZTI4MzYxOTcxMmM3XkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80',
    trailerId: 'KWt9dzrc1Go',
    teaserId: 'KWt9dzrc1Go',
    cast: ['Mahesh Babu', 'Trisha Krishnan', 'Prakash Raj', 'Sonu Sood'],
    gallery: [
      { id: 'g3', url: 'https://images.unsplash.com/photo-1518131672697-613becd4fab5?auto=format&fit=crop&q=80', alt: 'Village Scene' },
      { id: 'g4', url: 'https://images.unsplash.com/photo-1621644788350-0255c2f0f80e?auto=format&fit=crop&q=80', alt: 'Intense Look' },
    ]
  },
  {
    id: 'pokiri',
    title: 'Pokiri',
    year: 2006,
    director: 'Puri Jagannadh',
    boxOffice: '₹66 Crore',
    tagline: 'Evadu Kodithe Dimma Tirigi Mind Block Aipothudho.. Vaade Pandugadu',
    synopsis: 'A ruthless undercover police officer infiltrates a mafia gang to eliminate the city\'s underworld kingpin, all while maintaining the facade of an unscrupulous thug.',
    theme: {
      base: 'from-blue-900 to-black',
      accent: 'text-amber-500',
      surface: 'bg-zinc-800/80',
      frameStyle: 'action-metal',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNGEwOWUzNmYtYzE0MC00ZTk2LWI0NjAtMTIxMTRhMWQyYmU4XkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80',
    trailerId: 'Eizdl6D0O9M',
    teaserId: 'Eizdl6D0O9M',
    cast: ['Mahesh Babu', 'Ileana D\'Cruz', 'Prakash Raj', 'Nassar'],
    gallery: [
      { id: 'g1', url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80', alt: 'Action Scene' },
      { id: 'g2', url: 'https://images.unsplash.com/photo-1588824108871-33230a38ebd2?auto=format&fit=crop&q=80', alt: 'Dramatic Shot' },
    ]
  },
  {
    id: 'khaleja',
    title: 'Khaleja',
    year: 2010,
    director: 'Trivikram Srinivas',
    boxOffice: '₹35 Crore',
    tagline: 'Daivam Manushya Rupena',
    synopsis: 'A cab driver is worshipped as an incarnation of god by a remote village, and he must inevitably live up to their faith by saving them from a land mafia.',
    theme: {
      base: 'from-yellow-950 to-black',
      accent: 'text-yellow-500',
      surface: 'bg-yellow-900/80',
      frameStyle: 'rustic-stone',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BZjg5NjVkMTQtMWNlNy00YjQ2LTlkMjktYzA0ZmY2NDg4ZDAwXkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1502476579247-e17ee72fbf43?auto=format&fit=crop&q=80',
    trailerId: 'UrHkqs-BrcQ',
    teaserId: 'UrHkqs-BrcQ',
    cast: ['Mahesh Babu', 'Anushka Shetty', 'Prakash Raj'],
    gallery: [
      { id: 'kh1', url: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80', alt: 'Desert' },
      { id: 'kh2', url: 'https://images.unsplash.com/photo-1502476579247-e17ee72fbf43?auto=format&fit=crop&q=80', alt: 'Village' },
    ]
  },
  {
    id: 'dookudu',
    title: 'Dookudu',
    year: 2011,
    director: 'Sreenu Vaitla',
    boxOffice: '₹101 Crore',
    tagline: 'Daring and Dashing',
    synopsis: 'A brave police officer sets out on an elaborate charade in Istanbul and Hyderabad to protect his father, a politician who has recently awakened from a long coma.',
    theme: {
      base: 'from-red-950 to-black',
      accent: 'text-red-500',
      surface: 'bg-red-900/80',
      frameStyle: 'action-metal',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BZmQ3OWVjNTAtOWRhNC00ODc5LWExZjgtN2U4MDgzNmFhMjdiXkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1506501139174-099022df5260?auto=format&fit=crop&q=80',
    trailerId: 'RJ_bi1qKymA',
    teaserId: 'RJ_bi1qKymA',
    cast: ['Mahesh Babu', 'Samantha', 'Prakash Raj'],
    gallery: [
      { id: 'dk1', url: 'https://images.unsplash.com/photo-1555589658-067f91807d9b?auto=format&fit=crop&q=80', alt: 'Police' },
      { id: 'dk2', url: 'https://images.unsplash.com/photo-1506501139174-099022df5260?auto=format&fit=crop&q=80', alt: 'Istanbul' },
    ]
  },
  {
    id: 'businessman',
    title: 'Businessman',
    year: 2012,
    director: 'Puri Jagannadh',
    boxOffice: '₹95 Crore',
    tagline: 'Guns Don\'t Need Agreements',
    synopsis: 'Aiming to rule the city, a ruthless man arrives in Mumbai and systematically takes over the criminal underworld, challenging the police commissioner.',
    theme: {
      base: 'from-amber-950 to-black',
      accent: 'text-amber-500',
      surface: 'bg-amber-900/80',
      frameStyle: 'corporate-glass',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BZjlhNTI5MjgtODIzYi00ODgzLWE3NDAtM2IyYTIyZWUxNDNhXkEyXkFqcGdeQXVyOTY4MTUyMjI@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80',
    trailerId: '1qJRNcouLOY',
    teaserId: '1qJRNcouLOY',
    cast: ['Mahesh Babu', 'Kajal Aggarwal', 'Prakash Raj'],
    gallery: [
      { id: 'bm1', url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80', alt: 'Mumbai Skyline' },
      { id: 'bm2', url: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80', alt: 'Underworld Map' },
    ]
  },
  {
    id: '1nenokkadine',
    title: '1: Nenokkadine',
    year: 2014,
    director: 'Sukumar',
    boxOffice: '₹70 Crore',
    tagline: 'Who are you?',
    synopsis: 'A rock star suffering from a psychological disorder that blurs the lines between reality and imagination seeks revenge for the murder of his parents.',
    theme: {
      base: 'from-zinc-950 to-black',
      accent: 'text-neutral-400',
      surface: 'bg-zinc-900/80',
      frameStyle: 'corporate-glass',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzcwMzkwODE1NF5BMl5BanBnXkFtZTgwNzA1NzAwMTE@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f924?auto=format&fit=crop&q=80',
    trailerId: 'NKTUbFsN8WA',
    teaserId: 'NKTUbFsN8WA',
    cast: ['Mahesh Babu', 'Kriti Sanon', 'Nassar'],
    gallery: [
      { id: 'neo1', url: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&q=80', alt: 'Mind Thriller' },
      { id: 'neo2', url: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f924?auto=format&fit=crop&q=80', alt: 'Concert' },
    ]
  },
  {
    id: 'srimanthudu',
    title: 'Srimanthudu',
    year: 2015,
    director: 'Koratala Siva',
    boxOffice: '₹144 Crore',
    tagline: 'Wealth has a new meaning.',
    synopsis: 'Harsha, a multi-millionaire, adopts a village to bring about a change and uplift the lives of the people residing there.',
    theme: {
      base: 'from-emerald-950 to-black',
      accent: 'text-emerald-400',
      surface: 'bg-emerald-900/80',
      frameStyle: 'rustic-stone',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BN2RiZmQ0ZDItY2YzNi00YThjLTgyYjQtNDM2ZDYzNTJmZWI2XkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80',
    trailerId: 'dlvgG-hZ9xc',
    teaserId: 'dlvgG-hZ9xc',
    cast: ['Mahesh Babu', 'Shruti Haasan', 'Jagapathi Babu', 'Rajendra Prasad'],
    gallery: [
      { id: 'sri1', url: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&q=80', alt: 'Village' },
      { id: 'sri2', url: 'https://images.unsplash.com/photo-1554104707-a76b270e4fc0?auto=format&fit=crop&q=80', alt: 'Bicycle Ride' },
    ]
  },
  {
    id: 'bharatanenenu',
    title: 'Bharat Ane Nenu',
    year: 2018,
    director: 'Koratala Siva',
    boxOffice: '₹225 Crore',
    tagline: 'A Promise is a Promise',
    synopsis: 'To fulfill a promise made to his father, a young graduate returns to India and unexpectedly becomes the Chief Minister of undivided Andhra Pradesh.',
    theme: {
      base: 'from-blue-950 to-black',
      accent: 'text-blue-400',
      surface: 'bg-blue-900/80',
      frameStyle: 'corporate-glass',
    },
    posterUrl: 'https://images.unsplash.com/photo-1541872575810-bb2e482aff07?auto=format&fit=crop&q=80',
    bgUrl: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80',
    trailerId: 'IvSoRWkaKn4',
    teaserId: 'IvSoRWkaKn4',
    cast: ['Mahesh Babu', 'Kiara Advani', 'Prakash Raj'],
    gallery: [
      { id: 'ban1', url: 'https://images.unsplash.com/photo-1541872575810-bb2e482aff07?auto=format&fit=crop&q=80', alt: 'Assembly' },
      { id: 'ban2', url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80', alt: 'Podium' },
    ]
  },
  {
    id: 'maharshi',
    title: 'Maharshi',
    year: 2019,
    director: 'Vamshi Paidipally',
    boxOffice: '₹175 Crore',
    tagline: 'Join his journey.',
    synopsis: 'Rishi, a billionaire businessman, returns to his homeland to mend his relationship with his best friend and help a struggling agricultural village in the process.',
    theme: {
      base: 'from-indigo-950 to-black',
      accent: 'text-indigo-400',
      surface: 'bg-indigo-900/80',
      frameStyle: 'corporate-glass',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BZmU5NDU0YjktYzYwYy00N2FiLWI2YmYtNzhjOTg4NjkwN2IyXkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80',
    trailerId: 'ByjXIbg4hjw',
    teaserId: 'ByjXIbg4hjw',
    cast: ['Mahesh Babu', 'Pooja Hegde', 'Allari Naresh', 'Jagapathi Babu'],
    gallery: [
      { id: 'mah1', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80', alt: 'Corporate' },
      { id: 'mah2', url: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80', alt: 'Fields' },
    ]
  },
  {
    id: 'gunturkaaram',
    title: 'Guntur Kaaram',
    year: 2024,
    director: 'Trivikram Srinivas',
    boxOffice: '₹180 Crore',
    tagline: 'Highly Inflammable',
    synopsis: 'Years after his mother abandons him, a rebellious man from Guntur demands answers when she suddenly asks him to sever all ties with her legally.',
    theme: {
      base: 'from-red-900 to-black',
      accent: 'text-red-500',
      surface: 'bg-red-950/80',
      frameStyle: 'rustic-stone',
    },
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BYjA3NTExNzMtNjA2Ny00NTFiLWFlNDctMjdiODliY2Y5ZThiXkEyXkFqcGc@._V1_.jpg',
    bgUrl: 'https://images.unsplash.com/photo-1574686001090-d86baadbfbdf?auto=format&fit=crop&q=80',
    trailerId: 'DYLG65xz55U',
    teaserId: 'DYLG65xz55U',
    cast: ['Mahesh Babu', 'Sreeleela', 'Ramya Krishna', 'Prakash Raj'],
    gallery: [
      { id: 'gk1', url: 'https://images.unsplash.com/photo-1596404192931-158a12e20b33?auto=format&fit=crop&q=80', alt: 'Spices' },
      { id: 'gk2', url: 'https://images.unsplash.com/photo-1574686001090-d86baadbfbdf?auto=format&fit=crop&q=80', alt: 'Action Sparks' },
    ]
  },
  {
    id: 'ssmb29',
    title: 'SSMB29 (Upcoming)',
    year: 2026,
    director: 'S. S. Rajamouli',
    boxOffice: 'Upcoming',
    tagline: 'An Epic African Globe-trotting Adventure',
    synopsis: 'A highly anticipated massive-scale action-adventure film directed by S. S. Rajamouli, featuring exhilarating stunts and a jungle adventure backdrop.',
    theme: {
      base: 'from-green-950 to-black',
      accent: 'text-green-500',
      surface: 'bg-green-900/80',
      frameStyle: 'rustic-stone',
    },
    posterUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80',
    bgUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80',
    trailerId: 'hjuOqEWhojM',
    teaserId: 'hjuOqEWhojM',
    cast: ['Mahesh Babu'],
    gallery: [
      { id: 'ssmb1', url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80', alt: 'Jungle' },
      { id: 'ssmb2', url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80', alt: 'Safari Wildlife' },
    ]
  }
];

export const CHARACTERS: Character[] = [
  {
    id: 'ajay',
    name: 'Ajay',
    movie: 'Okkadu',
    quote: 'Nenu Charminar kaada unnanu... vachi teesuku po!',
    description: 'A daring state-level Kabaddi player who takes on a faction leader.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BYTM1M2UxNDgtMjc2OS00ODA0LTk3NjQtYzgzMGJiOWYyYTAzXkEyXkFqcGdeQXVyMTY4MjU1NjM4._V1_.jpg'
  },
  {
    id: 'nandu',
    name: 'Nandu / Pardhu',
    movie: 'Athadu',
    quote: 'Nijam cheppe dhairyam lenappudu, abaddham cheppe hakku evariki ledhu.',
    description: 'A silent, precise, and deadly professional assassin.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BYzU5YmY2NzQtZTVhZS00ZDQyLWI1YTQtZTI4MzYxOTcxMmM3XkEyXkFqcGc@._V1_.jpg'
  },
  {
    id: 'pandu',
    name: 'Pandu',
    movie: 'Pokiri',
    quote: 'Evadu Kodithe Dimma Tirigi Mind Block Aipothudho.. Vaade Pandugadu',
    description: 'A ruthless undercover cop who operates with erratic rules.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BNGEwOWUzNmYtYzE0MC00ZTk2LWI0NjAtMTIxMTRhMWQyYmU4XkEyXkFqcGc@._V1_.jpg'
  },
  {
    id: 'seetharamaraju',
    name: 'Seetharama Raju',
    movie: 'Khaleja',
    quote: 'Devudu... kanipisthunnada?',
    description: 'A sarcastic cab driver destined to be a messiah for a ravaged village.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BZjg5NjVkMTQtMWNlNy00YjQ2LTlkMjktYzA0ZmY2NDg4ZDAwXkEyXkFqcGc@._V1_.jpg'
  },
  {
    id: 'suryabhai',
    name: 'Surya Bhai',
    movie: 'Businessman',
    quote: 'Yuddham chethakanivade dharmam gurinchi matladthadu!',
    description: 'An unapologetic mastermind aiming to rule the organized crime syndicates.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BZjlhNTI5MjgtODIzYi00ODgzLWE3NDAtM2IyYTIyZWUxNDNhXkEyXkFqcGdeQXVyOTY4MTUyMjI@._V1_.jpg'
  },
  {
    id: 'gautham',
    name: 'Gautham',
    movie: '1: Nenokkadine',
    quote: 'Who are you?',
    description: 'A rockstar fighting his own mind, unable to differentiate reality and illusions.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BNzcwMzkwODE1NF5BMl5BanBnXkFtZTgwNzA1NzAwMTE@._V1_.jpg'
  },
  {
    id: 'harsha',
    name: 'Harsha',
    movie: 'Srimanthudu',
    quote: 'Ooru naku chala icchindi, tirigi icheyali...',
    description: 'A humble billionaire heir finding purpose by adopting and saving a rural village.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BN2RiZmQ0ZDItY2YzNi00YThjLTgyYjQtNDM2ZDYzNTJmZWI2XkEyXkFqcGc@._V1_.jpg'
  },
  {
    id: 'bharatram',
    name: 'Bharat Ram',
    movie: 'Bharat Ane Nenu',
    quote: 'I, Bharat... swear in the name of God...',
    description: 'A young visionary Chief Minister breaking the mold to fulfill his father’s legacy.',
    imageUrl: 'https://images.unsplash.com/photo-1541872575810-bb2e482aff07?auto=format&fit=crop&q=80'
  },
  {
    id: 'ramana',
    name: 'Veera Venkata Ramana',
    movie: 'Guntur Kaaram',
    quote: 'Emanukuntunnav ra... Ramana...',
    description: 'A fiery, rebellious man seeking answers from the mother who abandoned him.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BYjA3NTExNzMtNjA2Ny00NTFiLWFlNDctMjdiODliY2Y5ZThiXkEyXkFqcGc@._V1_.jpg'
  }
];

export const MILESTONES: Milestone[] = [
  { year: '1999', title: 'Debut in Rajakumarudu', description: 'Won the Nandi Award for Best Male Debut.' },
  { year: '2003', title: 'Breakthrough with Okkadu', description: 'Became a phenomenal blockbuster, establishing him as a leading star.' },
  { year: '2006', title: 'The Pokiri Phenomenon', description: 'Shattered all existing box office records in Tollywood.' },
  { year: '2011', title: 'Dookudu Success', description: 'Set new benchmarks in Telugu cinema box office.' },
  { year: '2015', title: 'Srimanthudu Impact', description: 'A massive hit with a strong social message.' },
  { year: '2019', title: 'Maharshi & National Award', description: 'Film won the National Film Award for Best Popular Film Providing Wholesome Entertainment.' },
  { year: '2026', title: 'Global Journey Begins', description: 'Embarking on the biggest film chapter in Indian cinema history with SSMB29.' },
];
