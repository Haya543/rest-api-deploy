import { creatApp } from './app.js'
import { MovieModel } from './models/database/mysql/movie.js'

creatApp({ movieModel: MovieModel })
