import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import userRouter from './routes/user.routes.js';
import { authenticate } from './middleware/auth.middleware.js';
import urlrouter from './routes/url.route.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(authenticate);

// Serve built frontend if available
const frontendDist = path.join(__dirname, 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));
}

app.get('/api/health', (req, res) => {
    return res.json({ status: 'Server is up and running....' });
});

app.use('/user', userRouter);
app.use(urlrouter);

// If frontend is built and route is not caught by urlrouter, serve frontend SPA
if (fs.existsSync(frontendDist)) {
    app.get('*', (req, res, next) => {
        // Only if it doesn't look like an API route
        if (req.path.startsWith('/user') || req.path.startsWith('/shorten') || req.path.startsWith('/codes')) {
            return next();
        }
        res.sendFile(path.join(frontendDist, 'index.html'));
    });
}

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

