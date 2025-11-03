import React, { useEffect, useState } from "reac                   t";

function Insta() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace 'YOUR_ACCESS_TOKEN' and 'USER_ID' with real values
    const url = `https://graph.instagram.com/me/media?fields=id,caption,media_url,permalink&access_token=YOUR_ACCESS_TOKEN`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        setPosts(data.data || []);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching Instagram posts:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading Instagram posts...</p>;

  return (
    <div>
      <h2>Instagram Feed</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <a href={post.permalink} target="_blank" rel="noopener noreferrer">
              <img src={post.media_url} alt={post.caption} width="150" />
              <p>{post.caption}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Insta;
