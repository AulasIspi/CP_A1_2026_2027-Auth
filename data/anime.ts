export type ListStatus = 'Assistindo' | 'Quero assistir';

export type Anime = {
  id: string;
  title: string;
  image: string;
  rating: string;
  year: number;
  episodes: number;
  genres: string[];
  synopsis: string;
  status: ListStatus;
};

export const animeCatalog: Anime[] = [
  {
    id: 'frieren',
    title: 'Frieren: Beyond Journey’s End',
    image: 'https://cdn.myanimelist.net/images/anime/1015/138006.jpg',
    rating: '9.4',
    year: 2023,
    episodes: 28,
    genres: ['Aventura', 'Fantasia'],
    synopsis: 'Uma maga elfa parte em uma jornada para entender melhor os humanos.',
    status: 'Assistindo',
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    image: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg',
    rating: '8.6',
    year: 2020,
    episodes: 24,
    genres: ['Ação', 'Fantasia'],
    synopsis: 'Yuji entra no mundo das maldições para proteger quem ama.',
    status: 'Assistindo',
  },
  {
    id: 'demon-slayer',
    title: 'Demon Slayer',
    image: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
    rating: '8.5',
    year: 2019,
    episodes: 26,
    genres: ['Ação', 'Aventura'],
    synopsis: 'Tanjiro busca uma cura para a irmã após uma tragédia.',
    status: 'Quero assistir',
  },
  {
    id: 'attack-on-titan',
    title: 'Attack on Titan',
    image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
    rating: '9.1',
    year: 2013,
    episodes: 25,
    genres: ['Ação', 'Drama'],
    synopsis: 'A humanidade luta para sobreviver atrás de enormes muralhas.',
    status: 'Quero assistir',
  },
  {
    id: 'one-piece',
    title: 'One Piece',
    image: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg',
    rating: '9.0',
    year: 1999,
    episodes: 1100,
    genres: ['Aventura', 'Ação'],
    synopsis: 'Luffy e sua tripulação navegam em busca do maior tesouro.',
    status: 'Assistindo',
  },
  {
    id: 'spy-family',
    title: 'SPY x FAMILY',
    image: 'https://cdn.myanimelist.net/images/anime/1441/122795.jpg',
    rating: '8.4',
    year: 2022,
    episodes: 25,
    genres: ['Comédia', 'Ação'],
    synopsis: 'Uma família improvável esconde segredos para cumprir uma missão.',
    status: 'Quero assistir',
  },
  {
    id: 'haikyu',
    title: 'Haikyu!!',
    image: 'https://cdn.myanimelist.net/images/anime/7/76014.jpg',
    rating: '8.7',
    year: 2014,
    episodes: 25,
    genres: ['Drama', 'Comédia'],
    synopsis: 'Shoyo Hinata sonha em se tornar um grande jogador de vôlei.',
    status: 'Quero assistir',
  },
  {
    id: 'chainsaw-man',
    title: 'Chainsaw Man',
    image: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg',
    rating: '8.5',
    year: 2022,
    episodes: 12,
    genres: ['Ação', 'Fantasia'],
    synopsis: 'Denji caça demônios para tentar realizar seus sonhos simples.',
    status: 'Assistindo',
  },
];

export const featuredAnime = animeCatalog[0];
export const animeGenres = ['Todos', 'Ação', 'Aventura', 'Fantasia', 'Drama', 'Comédia'];
