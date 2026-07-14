-- Create movies table for local content
CREATE TABLE IF NOT EXISTS movies (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  name TEXT,
  overview TEXT,
  release_date TEXT,
  vote_average REAL DEFAULT 0,
  poster_path TEXT,
  backdrop_path TEXT,
  video_path TEXT,
  subtitle_path TEXT,
  is_local BOOLEAN DEFAULT true,
  quality TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE movies ENABLE ROW LEVEL SECURITY;

-- Allow public read access to movies
CREATE POLICY "Movies are publicly readable"
  ON movies FOR SELECT
  USING (true);

-- Insert the Monster High movies
INSERT INTO movies (id, title, name, overview, release_date, vote_average, poster_path, backdrop_path, video_path, subtitle_path, is_local, quality) VALUES
('local-mh-9', 'Monster High: Frights, Camera, Action!', 'Monster High: Frights, Camera, Action!', 'When Draculaura is led to believe she''s the rightful heir to the vampire throne, she and her ghoulfriends are whisked away to Transylvania for a royal coronation to die for.', '2014-03-25', 7.2, '/v0wFzK7Jp4bswK6Hk4sLpPhPexX.jpg', '/hK0P651F1eW6yO0oE86QzF5x9gJ.jpg', '/movies/Monster High 9 Frights Camera Action 2014.mp4', '/movies/Monster.High.Frights.Camera.Action.English-WWW.MY-SUBS.CO.vtt', true, 'HD'),
('local-mh-10', 'Monster High: Freaky Fusion', 'Monster High: Freaky Fusion', 'While attempting to help Frankie Stein learn more about her freakily cool scaritage, the ghoulfriends travel back in time to the first day ever of Monster High!', '2014-09-30', 7.0, '/w9xGgM5B4YhR01wE8bPh5O6c9gK.jpg', '/i7z4fK5E8bpH4yR0wE8bPh5O6c9.jpg', '/movies/Monster High 10 Freaky Fusion 480P (2014).mp4', '/movies/Monster.High.Freaky.Fusion.2014.1080p.BluRay.x264-[YTS.AG]-en.vtt', true, 'SD 480p'),
('local-mh-11', 'Monster High: Haunted', 'Monster High: Haunted', 'When Spectra Vondergeist goes back to her old ghost school to find out why Monster High is being haunted, the other ghouls use Boogey Sand to transform into ghosts so they can follow her.', '2015-03-24', 6.9, '/qS8yK5E8bpH4yR0wE8bPh5O6c9gL.jpg', '/i7z4fK5E8bpH4yR0wE8bPh5O6c9M.jpg', '/movies/Monster High 11 Haunted 480P (2014).mp4', '/movies/Monster High_ Haunted-English.vtt', true, 'SD 480p'),
('local-mh-12', 'Monster High: Boo York, Boo York', 'Monster High: Boo York, Boo York', 'It''s lights, camera, action for the Monster High ghouls as they arrive in Boo York City! Cleo de Nile is invited to attend a fancy gala celebrating the return of a magical comet.', '2015-09-29', 7.5, '/u6k5E8bpH4yR0wE8bPh5O6c9gN.jpg', '/i7z4fK5E8bpH4yR0wE8bPh5O6c9O.jpg', '/movies/Monster High 12 Boo York Boo York 2015 720p.mp4', '/movies/Monster High_.Boo York, Boo York.2015.WEBRip.Netflix.en[cc].vtt', true, 'HD 720p'),
('local-mh-13', 'Monster High: Great Scarrier Reef', 'Monster High: Great Scarrier Reef', 'When the ghouls get pulled into the school swimming pool, they find themselves transported to the gore-geous underwater world of the Great Scarrier Reef.', '2016-02-12', 6.8, '/v7k5E8bpH4yR0wE8bPh5O6c9gP.jpg', '/i7z4fK5E8bpH4yR0wE8bPh5O6c9Q.jpg', '/movies/Monster High 13 Great Scarrier Reef 720P (2016).mp4', '/movies/Monster.High.The.Great.Scarrier.Reef.2016.720p.BRRip.x264.AAC-ETRG-en.vtt', true, 'HD 720p'),
('local-mh-series', 'Every Monster High Episode EVER!', 'Every Monster High Episode EVER! (6-Hour Special)', 'A massive compilation featuring every single episode of the classic Monster High series. Sit back, relax, and binge-watch the entire ghoul heritage in one epic 6-hour marathon session.', '2026-02-12', 8.5, '/z7k5E8bpH4yR0wE8bPh5O6c9gR.jpg', '/i7z4fK5E8bpH4yR0wE8bPh5O6c9S.jpg', '/movies/Every Monster High Episode EVER 6 Hour Compilation Monster High 480p.mp4', '/movies/Every Monster High Episode EVER! 6 Hour Compilation Monster High.vtt', true, 'SD 480p compilation');