import React from 'react';
import { motion } from 'framer-motion';
import { Star, PlayCircle } from 'lucide-react';
import { getImageUrl } from '../api/index';

const MovieCard = ({ item, onClick }) => {
  const title = item.title || item.name;
  const releaseDate = item.release_date || item.first_air_date;
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
  const seasonLabel = item.season ? `Season ${item.season}${item.episode ? ` • Ep ${item.episode}` : ''}` : null
  const imageSrc = item.posterUrl || getImageUrl(item.poster_path)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      onClick={onClick}
      className="movie-card glass"
    >
      <div className="card-image">
        <img src={imageSrc} alt={title} loading="lazy" />
        <div className="card-overlay">
          <PlayCircle size={48} className="play-icon" />
        </div>
        <div className="card-rating">
          <Star size={14} fill="var(--accent-color)" stroke="var(--accent-color)" />
          <span>{rating}</span>
        </div>
      </div>
      <div className="card-info">
        <h3>{title}</h3>
        <p>{seasonLabel || (releaseDate ? new Date(releaseDate).getFullYear() : 'Unknown')}</p>
      </div>
    </motion.div>
  );
};

export default MovieCard;
