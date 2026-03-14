import { useEffect, useState } from 'react';

function useFavoriteDetails({ favorites, showFavorites }) {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFavoriteRecipes = async () => {
      if (!showFavorites || favorites.length === 0) {
        setFavoriteRecipes([]);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const promises = favorites.map((id) =>
          fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
            .then((res) => res.json())
            .then((data) => (data.meals ? data.meals[0] : null))
        );
        const results = await Promise.all(promises);
        setFavoriteRecipes(results.filter(Boolean));
      } catch (err) {
        setError('Failed to load favorites.');
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteRecipes();
  }, [favorites, showFavorites]);

  return { favoriteRecipes, loading, error };
}

export default useFavoriteDetails;
