const profiles = {
  cristiano: {
    name: "Cristiano Ronalod",
    bio: "GOAT Footballer",
    followers: "660M",
  },
  Nike: {
    name: "Nike",
    bio: "Just Do It",
    followers: "2B",
  },
  ben: {
    name: "Ben Stone",
    bio: "I am a Frontend Developer.",
    followers: "100k",
  },
};

export default async function ProfilePage({ params }) {
  const { username } = await params;
  const profile = profiles[username];

  if (!profile) {
    return(
      <h1>User not found</h1>
    )
  };
  return <main>
    <h1>@{username}</h1>
    <h2>{profile.name}</h2>
    <h3>{profile.bio}</h3>
    <h3>{profile.followers}</h3>
  </main>
};