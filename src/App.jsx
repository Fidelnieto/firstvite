import { useState } from "react";
import {} from "./App.css";

export function App({ name, username }) {
  const [isFollowing, setIsFollowing] = useState(false);

  const text = isFollowing ? "Following" : "Follow";
  const buttonClassName = isFollowing
    ? "tw-followCard-button-isFollowing"
    : "tw-followCard-button";

  const handleClick = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <>
      <div className="tw-followCard">
        <div className="tw-followCard-img">
          <img
            src="https://www.shutterstock.com/image-vector/young-smiling-man-avatar-3d-600nw-2124054758.jpg"
            alt="Imagen de Usuario"
          />
        </div>
        <div className="tw-followCard-name">
          <strong>{name}</strong> <br />
          <span>@{username}</span>
        </div>
        <div className={buttonClassName}>
          <button onClick={handleClick}>{text}</button>
        </div>
      </div>
    </>
  );
}
