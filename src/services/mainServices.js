import axios from "axios";

const apiKey = "614b35a1316558e9e6a92a5711d5f2bb";

export async function getMovies(params = {}) {
  try {
    const { data } = await axios.get('https://api.themoviedb.org/3/discover/movie', {
      params: {
        api_key: apiKey,
        ...params,
      },
    });
    return data;
  } catch (error) {
    console.error(error);
    return { results: []};
  }
}

export async function getPopularMovies(params = {}) {
  try {
    const { data } = await axios.get('https://api.themoviedb.org/3/movie/popular?', {
      params: {
        api_key: apiKey,
        ...params,
      },
    });
    return data;
  } catch (error) {
    console.error(error);
    return { results: []};
  }
}

export async function getTvShows(params = {}) {
  try {
    const { data } = await axios.get('https://api.themoviedb.org/3/discover/tv', {
      params: {
        api_key: apiKey,
        ...params,
      },
    });
    console.log("API Response:", data);
    return data;
  } catch (error) {
    return error.response?.data || { message: "Something went wrong" };
  }
}

// Get Movie Details
export async function getMovieDetails(id) {
  try {
    const { data } = await axios.get(`https://api.themoviedb.org/3/movie/${id}`, {
      params: { api_key: apiKey, language: "en-US" },
    });
    return data;
  } catch (error) {
    return error.response?.data || { message: "Something went wrong" };
  }
}

// Get Movie Credits (Cast)
export async function getMovieCredits(id) {
  try {
    const { data } = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}/credits`,
      { params: { api_key: apiKey, language: "en-US" } }
    );
    return data;  
  } catch (error) {
    return error.response?.data || { message: "Something went wrong" };
  }
}


// ✅ Get TV Show Details
export async function getTvDetails(id) {
  try {
    const { data } = await axios.get(`https://api.themoviedb.org/3/tv/${id}`, {
      params: { api_key: apiKey, language: "en-US" },
    });
    return data;
  } catch (error) {
    return error.response?.data || { message: "Something went wrong" };
  }
}

// ✅ Get TV Show Credits (Cast)
export async function getTvCredits(id) {
  try {
    const { data } = await axios.get(`https://api.themoviedb.org/3/tv/${id}/credits`, {
      params: { api_key: apiKey, language: "en-US" },
    });
    return data.cast || [];
  } catch (error) {
    return error.response?.data || { message: "Something went wrong" };
  }
}
