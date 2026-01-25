import React, { useState } from "react";
import "./MoodSongs.css";

const MoodSongs = ({ Songs }) => {
  const [isPlaying, setIsPlaying] = useState(null);
  const handlePlayPause = (index) => {
    if (isPlaying === index) {
      setIsPlaying(null);
    } else {
      setIsPlaying(index);
    }
  };

  return (
    <section className="recommended-tracks">
      <h2 className="section-title">Recommended Tracks</h2>
      <div className="tracks-list">
        {Songs.length > 0 ? (
          Songs.map((song, index) => (
            <div className="track-item" key={index}>
              <div className="track-info">
                <h3 className="track-title">{song.title}</h3>
                <p className="track-artist">{song.artist}</p>
              </div>
              <div className="track-controls">
                {isPlaying === index && (
                  <audio
                    src={song.audio}
                    style={{ display: "none" }}
                    autoPlay={isPlaying === index}
                  />
                )}
                <button 
                  className="play-button" 
                  onClick={() => handlePlayPause(index)}
                >
                  {isPlaying === index ? (
                    <span className="pause-icon">⏸</span>
                  ) : (
                    <span className="play-icon">▶</span>
                  )}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-tracks">
            <p>Click "Start Listening" to get mood-based recommendations</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MoodSongs;
