import React from "react";
import { Link } from "react-router-dom";

const FriendCard = ({ friend }) => {

  const getLanguageFlag = (language) => {
    const flags = {
      English: "🇺🇸",
      Hindi: "🇮🇳",
      Spanish: "🇪🇸",
      French: "🇫🇷",
      German: "🇩🇪",
      Chinese: "🇨🇳",
      Japanese: "🇯🇵",
    };
    return flags[language] || "🌐";
  };

  return (
    <div className="card bg-base-200 shadow-md p-4">

      {/* ✅ AVATAR + NAME */}
      <div className="flex items-center gap-3">

        <div className="avatar">
          <div className="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img
              src={`https://api.dicebear.com/7.x/adventurer/png?seed=${friend.fullName}`}
              alt={friend.fullName}
            />
          </div>
        </div>

        <h3 className="font-semibold truncate">
          {friend.fullName}
        </h3>

      </div>

      {/* Languages */}
      <div className="flex flex-wrap gap-1.5 mb-3 mt-3">
        
        <span className="badge badge-secondary text-xs">
          {getLanguageFlag(friend.nativeLanguage)}
          &nbsp; Native: {friend.nativeLanguage}
        </span>

        <span className="badge badge-outline text-xs">
          {getLanguageFlag(friend.learningLanguage)}
          &nbsp; Learning: {friend.learningLanguage}
        </span>

      </div>

      {/* Button */}
      <Link
        to={`/chat/${friend._id}`}
        className="btn btn-outline w-full"
      >
        Message
      </Link>

    </div>
  );
};

export default FriendCard;