import fs from 'fs';
import path from 'path';

const moviesDir = './public/movies';

fs.readdir(moviesDir, (err, files) => {
  if (err) {
    console.error('Could not list the directory.', err);
    process.exit(1);
  }

  files.forEach((file) => {
    if (path.extname(file) === '.srt') {
      const srtPath = path.join(moviesDir, file);
      const vttPath = srtPath.replace('.srt', '.vtt');

      console.log(`Converting ${file} to VTT...`);
      
      fs.readFile(srtPath, 'utf8', (err, data) => {
        if (err) {
          console.error(`Error reading ${file}`, err);
          return;
        }

        // Convert SRT to VTT format
        // 1. Replace commas in timecodes with dots
        // 2. Add WEBVTT header at the top
        let vttContent = 'WEBVTT\n\n' + data.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');

        fs.writeFile(vttPath, vttContent, 'utf8', (err) => {
          if (err) {
            console.error(`Error writing ${file.replace('.srt', '.vtt')}`, err);
          } else {
            console.log(`Successfully created ${file.replace('.srt', '.vtt')}`);
          }
        });
      });
    }
  });
});
