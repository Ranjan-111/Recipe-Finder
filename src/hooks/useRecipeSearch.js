import { useState, useEffect } from 'react';

function useRecipeSearch({ searchTerm, showVegOnly, showFavorites }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError(null);
      try {
        let url;
        if (showVegOnly) {
          url = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian';
        } else {
          url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        setRecipes(data.meals || []);
      } catch (err) {
        setError('Failed to fetch recipes. Please check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    if (!showFavorites) {
      fetchRecipes();
    } else {
      setRecipes([]);
    }
  }, [searchTerm, showVegOnly, showFavorites]);

  return { recipes, loading, error };
}

export default useRecipeSearch;
