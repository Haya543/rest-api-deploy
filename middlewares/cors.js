import cors from 'cors'

const ACCEPTED_ORGINS = [
  'http://localhost:8080',
  'http://localhost:1234',
  'http://movies.com',
  'http://midu.dev'
]

export const corsMiddleware = ({ acceptedOrigins = ACCEPTED_ORGINS } = {}) => cors({
  origin: (origin, callback) => {
    if (acceptedOrigins.includes(origin)) { return callback(null, true) }

    if (!origin) { return callback(null, true) }

    return callback(new Error('Not allowed by CORS'))
  }
})
