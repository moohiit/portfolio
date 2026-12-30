import { codingProfiles } from "../data.js";
import Icon from "./Icon.jsx";

export default function CodingProfiles() {
  return (
    <div className="profiles-row" id="coding-profiles">
      {codingProfiles.map((p) => (
        <a className="card spot profile-link" key={p.name} href={p.link} target="_blank" rel="noopener noreferrer">
          <span className="icon-tile icon-tile--sm"><Icon name={p.icon} /></span>
          <span className="profile-text">
            <span className="profile-name">{p.name}</span>
            <span className="profile-handle">{p.handle}</span>
          </span>
          <Icon name="fas fa-arrow-up-right-from-square profile-arrow" />
        </a>
      ))}
    </div>
  );
}
