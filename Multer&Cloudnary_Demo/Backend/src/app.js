import express from 'express';
import morgan from 'morgan';
import PostRoutes from './Routers/post.router.js'
import cors from 'cors'

const app =express()
app.use(express.json())
app.use(morgan('dev'))
app.use(cors())

app.use('/api/' , PostRoutes );

export default app;