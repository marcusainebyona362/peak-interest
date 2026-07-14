import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Star, Download, Play, Shield, Wifi, ArrowLeft } from 'lucide-react';
import { getImageUrl, getBackdropUrl, getStreamUrl, getSubtitleUrl } from '../api/index';

const DetailsModal = ({ item, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState('');
  const [downloadedQuality, setDownloadedQuality] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  const title = item.title || item.name;
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
  const releaseDate = item.release_date || item.first_air_date;

  const downloadOptions = [
    { quality: '480p', size: '450 MB', format: 'MP4' },
    { quality: '720p', size: '1.2 GB', format: 'MP4' },
    { quality: '1080p', size: '2.4 GB', format: 'MKV' },
    { quality: '2160p (4K)', size: '8.5 GB', format: 'MKV' },
  ];

  const handleDownload = (option) => {
    if (downloading) return;
    setDownloading(true);
    setDownloadedQuality(option.quality);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            triggerMockDownload(option);
            setDownloading(false);
          }, 800);
          return 100;
        }
        setDownloadSpeed((Math.random() * 45 + 10).toFixed(1) + ' MB/s');
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 250);
  };

  const triggerMockDownload = (option) => {
    if (item.isLocal) {
      const link = document.createElement('a');
      link.href = getStreamUrl(item.id);
      link.download = `${title}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const content = `Peak Interest Offline Download System\n=================================\nMovie: ${title}\nQuality: ${option.quality}\nFormat: ${option.format}\nSize: ${option.size}\nDownloaded Successfully! Ready for offline viewing.\n\nThank you for choosing Peak Interest.`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '_')}_${option.quality}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const handleWatchNow = () => {
    if (item.isLocal) {
      setIsPlaying(true);
    } else {
      alert('This is a discover title. Direct offline streaming is active for Local Collection items only.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="modal-content glass"
        onClick={(e) => e.stopPropagation()}
      >
        {isPlaying ? (
          <div className="theater-mode">
            <div className="theater-header glass">
              <button className="back-btn" onClick={() => setIsPlaying(false)}>
                <ArrowLeft size={20} /> Exit Theater Mode
              </button>
              <span className="theater-title">{title}</span>
            </div>
            <video controls autoPlay className="theater-video">
              <source src={getStreamUrl(item.id)} type="video/mp4" />
              {item.subtitlePath && (
                <track
                  src={getSubtitleUrl(item.id)}
                  kind="subtitles"
                  srcLang="en"
                  label="English"
                  default
                />
              )}
              Your browser does not support HTML5 video streaming.
            </video>
          </div>
        ) : (
          <>
            <button className="close-btn glass" onClick={onClose}>
              <X size={20} />
            </button>

            <div
              className="modal-banner"
              style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1), #111111), url(${item.isLocal ? getImageUrl(item.poster_path) : getBackdropUrl(item.backdrop_path)})` }}
            >
              <div className="modal-banner-info">
                <span className="modal-badge">{item.isLocal ? 'Local Video File' : item.media_type === 'tv' ? 'TV Show' : 'Movie'}</span>
                <h2>{title}</h2>
                <div className="modal-meta">
                  <div className="rating-badge">
                    <Star size={14} fill="var(--accent-color)" stroke="var(--accent-color)" />
                    <span>{rating}</span>
                  </div>
                  <span>{releaseDate ? new Date(releaseDate).getFullYear() : 'Unknown'}</span>
                </div>
                {item.isLocal && (
                  <div className="modal-actions" style={{ marginTop: '24px' }}>
                    <button className="primary-btn flex-center gap-4" onClick={handleWatchNow}>
                      <Play size={18} fill="white" /> Stream Local Video
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-left">
                <h3>Overview</h3>
                <p>{item.overview || 'No overview available for this title.'}</p>
              </div>

              <div className="modal-right">
                <h3><Download size={18} /> {item.isLocal ? 'Direct Downloads' : 'Offline Downloads'}</h3>
                <p className="section-subtitle">{item.isLocal ? 'Instant high-speed local stream copy' : 'Secure, ad-free high-speed links'}</p>

                <div className="download-options-list">
                  {downloadOptions.map((opt, i) => (
                    <div key={i} className="download-card glass">
                      <div className="download-card-info">
                        <span className="quality-lbl">{opt.quality}</span>
                        <span className="size-lbl">{opt.size} • {opt.format}</span>
                      </div>
                      <button
                        disabled={downloading}
                        className="download-action-btn"
                        onClick={() => handleDownload(opt)}
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                {downloading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="download-progress-container glass"
                  >
                    <div className="progress-header">
                      <span className="pulse-text">Downloading {downloadedQuality}...</span>
                      <span className="speed-text">{downloadSpeed}</span>
                    </div>
                    <div className="progress-bar-bg">
                      <motion.div
                        className="progress-bar-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="progress-footer">
                      <span>{progress}% Completed</span>
                      <span className="flex-center gap-4"><Wifi size={14} /> Secure Tunnel</span>
                    </div>
                  </motion.div>
                )}

                <div className="download-trust">
                  <span className="flex-center gap-4"><Shield size={14} /> Encrypted direct streaming paths.</span>
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

export default DetailsModal;
