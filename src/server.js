import app from './app.js';
import './database/index.js'

const port = process.env.PORT || 3001;

app.listen(port, () => console.log(`Application is running at port ${port}`));

// app.listen(3001, () => console.log('Application is running at port 3001'));
