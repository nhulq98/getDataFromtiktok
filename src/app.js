import dotenv from 'dotenv';
dotenv.config();

import app from './server.js';

const PORT =
  process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Server running at http://localhost:${PORT}`
  );
});