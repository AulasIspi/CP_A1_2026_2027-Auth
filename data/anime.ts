export type MediaType = 'Anime' | 'Filme';
export type ListStatus = 'Quero assistir';

export type Anime = {
  id: string;
  title: string;
  image: string;
  rating: string;
  year: number;
  mediaType: MediaType;
  genre: string;
  synopsis: string;
  status: ListStatus;
  detail: string;
};

export const featuredAnime: Anime = {
  id: 'alem-das-nuvens',
  title: 'Além das nuvens',
  image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1000&q=85',
  rating: '9.4',
  year: 2026,
  mediaType: 'Anime',
  genre: 'Fantasia',
  synopsis: 'Uma aventura para descobrir o que existe além do horizonte.',
  status: 'Quero assistir',
  detail: '12 episódios',
};

export const animeCatalog: Anime[] = [
  featuredAnime,
  {
    id: 'ronin-aurora',
    title: 'Ronin: aurora',
    image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
    rating: '9.2',
    year: 2026,
    mediaType: 'Anime',
    genre: 'Ação',
    synopsis: 'Um guerreiro solitário parte em busca de um novo começo.',
    status: 'Quero assistir',
    detail: '12 episódios',
  },
  {
    id: 'orbita',
    title: 'Órbita',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=700&q=85',
    rating: '8.8',
    year: 2026,
    mediaType: 'Filme',
    genre: 'Ficção científica',
    synopsis: 'Uma tripulação enfrenta o desconhecido nos limites do espaço.',
    status: 'Quero assistir',
    detail: '2h 06min',
  },
  {
    id: 'ultimo-verao',
    title: 'O último verão',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700&q=85',
    rating: '8.6',
    year: 2025,
    mediaType: 'Filme',
    genre: 'Romance',
    synopsis: 'Uma história de encontros, despedidas e dias inesquecíveis.',
    status: 'Quero assistir',
    detail: '1h 48min',
  },
];

export const myListAnime = animeCatalog;
export const initialWatchlistIds = myListAnime.slice(1).map((anime) => anime.id);

export const continueWatching = {
  anime: featuredAnime,
  episode: 'T1:E4 · O vento mudou',
  progress: 0.62,
};
