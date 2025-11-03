import React, { useEffect, useState } from "react";

const APP_ID = "YOUR_INSTAGRAM_APP_ID";
const REDIRECT_URI = "http://localhost:3000/auth"; // must match your FB dev settings
const SERVER_URL = "http://localhost:5000"; // backend running here

export default function Insta() {
  const [user, setUser] = useState(null);
  const [media, setMedia] = useState([]);
  const [token, setToken] = useState(null);

  // Step 1: When Instagram redirects back with ?code=
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("code");
    if (code && !token) {
      fetch(`${SERVER_URL}/getAccessToken`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.access_token) {
            setToken(data.access_token);
            localStorage.setItem("insta_token", data.access_token);
          }
        })
        .catch((err) => console.error("Token error:", err));
    } else {
      const savedToken = localStorage.getItem("insta_token");
      if (savedToken) setToken(savedToken);
    }
  }, []);

  // Step 2: Fetch profile data
  useEffect(() => {
    if (token) {
      fetch(
        `https://graph.instagram.com/me?fields=id,username,account_type,media_count&access_token=${token}`
      )
        .then((res) => res.json())
        .then(setUser)
        .catch((err) => console.error(err));

      // Step 3: Fetch media (images/videos)
      fetch(
        `https://graph.instagram.com/me/media?fields=id,media_url,caption,media_type,permalink&access_token=${token}`
      )
        .then((res) => res.json())
        .then((data) => setMedia(data.data || []))
        .catch((err) => console.error(err));
    }
  }, [token]);

  // Step 4: Instagram Login Link
  const handleLogin = () => {
    window.location.href = `https://api.instagram.com/oauth/authorize?client_id=${APP_ID}&redirect_uri=${REDIRECT_URI}&scope=user_profile,user_media&response_type=code`;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">📸 Instagram API Demo</h1>

      {!token ? (
        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold"
        >
          Login with Instagram
        </button>
      ) : (
        <>
          {user && (
            <div className="bg-white shadow-md p-4 rounded-lg mb-6 text-center">
              <h2 className="text-2xl font-bold">@{user.username}</h2>
              <p className="text-gray-600">
                {user.account_type} account • {user.media_count} posts
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl">
            {media.map((m) => (
              <a
                key={m.id}
                href={m.permalink}
                target="_blank"
                rel="noreferrer"
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-2"
              >
                {m.media_type === "IMAGE" || m.media_type === "CAROUSEL_ALBUM" ? (
                  <img
                    src={m.media_url}
                    alt={m.caption}
                    className="w-full h-60 object-cover rounded-lg"
                  />
                ) : (
                  <video
                    controls
                    src={m.media_url}
                    className="w-full h-60 object-cover rounded-lg"
                  />
                )}
                <p className="text-sm mt-2 text-gray-700 truncate">{m.caption}</p>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
