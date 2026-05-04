const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Music database
const songs = {
  pop: [
    "Taylor Swift - Shake It Off",
    "Dua Lipa - Levitating",
    "Ed Sheeran - Shape of You"
  ],
  rock: [
    "Linkin Park - Numb",
    "Queen - Bohemian Rhapsody",
    "Imagine Dragons - Believer"
  ],
  rap: [
    "Eminem - Lose Yourself",
    "Drake - God's Plan",
    "Kendrick Lamar - HUMBLE."
  ],
  chill: [
    "Joji - Slow Dancing in the Dark",
    "The Weeknd - Call Out My Name",
    "Billie Eilish - Ocean Eyes"
  ]
};

// Health check route
app.get("/", (req, res) => {
  res.json({
    message: "Music Recommendation API is running"
  });
});

// Get all genres
app.get("/genres", (req, res) => {
  res.json({
    genres: Object.keys(songs)
  });
});

// Get recommendations by genre
app.get("/recommend/:genre", (req, res) => {
  const genre = req.params.genre.toLowerCase();

  if (!songs.hasOwnProperty(genre)) {
    return res.status(404).json({
      error: "Genre not found",
      availableGenres: Object.keys(songs)
    });
  }

  res.json({
    genre,
    recommendations: songs[genre]
  });
});

// Get random song recommendation
app.get("/random", (req, res) => {
  const genres = Object.keys(songs);

  const randomGenre = genres[Math.floor(Math.random() * genres.length)];
  const randomSongs = songs[randomGenre];

  const randomSong =
    randomSongs[Math.floor(Math.random() * randomSongs.length)];

  res.json({
    genre: randomGenre,
    song: randomSong
  });
});

// Handle unknown routes (fix safety issue)
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});