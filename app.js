import express from 'express'
import usersRoutes from './routes/users.js'
import carsRoutes from './routes/cars.js'
import albumsRoutes from './routes/albums.js'

const app = express();
const PORT = 3000

app.use(express.json());

app.use('/api/users', usersRoutes);
app.use('/api/cars', carsRoutes);
app.use('/api/albums', albumsRoutes);

app.listen(PORT, () => {
    console.log(`Server runs on port ${PORT}`);
})
