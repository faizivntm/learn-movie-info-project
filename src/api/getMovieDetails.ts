import { API_KEY, BASE_URL } from './baseConfig'

export const getMovieDetails = async (id: string) => {
    const response = await fetch(`${BASE_URL}?i=${id}&apiKey=${API_KEY}`)

    const data = response.json()

    return data
}
