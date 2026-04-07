const express = require('express');
const app = express();

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/likes', async (req, res) => {
  const universeId = req.query.universeId;
  if (!universeId) {
    return res.json({ error: 'Missing universeId' });
  }
  try {
    const response = await fetch(`https://games.roblox.com/v1/games?universeIds=${universeId}`);
    const data = await response.json();
    if (data.data && data.data[0]) {
      res.json({
        success: true,
        upVotes: data.data[0].upVotes || 0,
        downVotes: data.data[0].downVotes || 0
      });
    } else {
      res.json({ error: 'Game not found' });
    }
  } catch (error) {
    res.json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('Roblox Likes Proxy is running');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
