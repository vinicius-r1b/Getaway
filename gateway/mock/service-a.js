const express = require('express');
const app = express();
app.use(express.json());

app.get('/hello', (req, res) => {
  res.json({ service: 'service-a', message: 'hello from service A' });
});

app.post('/', (req, res) => {
  res.json({ service: 'service-a', received: req.body });
});

const port = 3001;
app.listen(port, () => console.log(`service-a listening on http://localhost:${port}`));
