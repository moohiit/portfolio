import { useState } from "react";
import Icon from "./Icon.jsx";

// The card is drawn by spotify-recently-played (github.com/JeffreyCA/spotify-recently-played-readme),
// which holds this account's Spotify authorization. It shows "Nothing to show" when Spotify reports
// no recent plays: private sessions, podcasts and plays on another account are not counted.
const SPOTIFY_USER = "316rzbhecq2khqsc4ysqdhbgqmdu";

export default function Spotify() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="spotify-panel" id="spotify">
      <div className="spotify-head">
        <Icon name="fab fa-spotify" />
        <span>What I've been listening to</span>
      </div>
      {failed ? (
        <p className="panel-empty">Spotify data is unavailable right now.</p>
      ) : (
        <a href={`https://open.spotify.com/user/${SPOTIFY_USER}`} target="_blank" rel="noopener noreferrer">
          <img
            src={`https://spotify-recently-played.jeffreyca.workers.dev/svg?user=${SPOTIFY_USER}&count=5&width=600&unique=1`}
            alt="Recently played tracks on Spotify"
            className="spotify-img"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        </a>
      )}
    </div>
  );
}
