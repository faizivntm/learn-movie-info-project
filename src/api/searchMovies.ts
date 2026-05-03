import { API_KEY, BASE_URL } from './baseConfig'

export const searchMovies = async (query: string) => {
    const response = await fetch(`${BASE_URL}?s=${query}&apiKey=${API_KEY}`)

    const data = await response.json()

    return data.Search ?? []
}
