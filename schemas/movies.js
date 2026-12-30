const z = require('zod')

const movieSchema = z.object({
  title: z.string({
    invalid_type_error: 'Movie title must be a string',
    required_error: 'Movie title is required.'
  }),
  year: z.number().int().min(1900).max(2030),
  director: z.string(),
  duration: z.number().int().min(1),
  poster: z.string().url({
    message: 'Poster must be a valid URL'
  }),
  rate: z.number().min(0).max(10).default(5),
  genre: z.array(
    z.enum(['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Thriller', 'Crime']),
    {
      requered_error: 'Movie genre is required',
      invalid_type_error: 'Movie genre must be an array of enum Genre'
    }
  )
})

function validateMovie (object) {
  return movieSchema.safeParse(object)
}

function validatePartialMovie (object) {
  // Sin el default(5): si no mandan rate, se conserva el que ya tenía la película
  return movieSchema.partial().extend({
    rate: z.number().min(0).max(10).optional()
  }).safeParse(object)
}

module.exports = { validateMovie, validatePartialMovie }
