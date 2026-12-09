import React from "react";

function UserAvatar({
  displayName = "",
  email = "",
  photoUrl = "",
  sizeClass = ""
}) {
  const label = (displayName || email || "Student").trim();
  const initial = label ? label[0].toUpperCase() : "S";

  return (
    <span className={`avatar ${sizeClass}`.trim()}>
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={`${label} avatar`}
          className="avatar-image"
        />
      ) : (
        <span>{initial}</span>
      )}
    </span>
  );
}

export default UserAvatar;
