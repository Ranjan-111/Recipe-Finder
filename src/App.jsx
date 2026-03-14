import { useState, useEffect, useRef, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import Loader from './components/Loader';
import './App.css';

const DEFAULT_SEARCH = 'chicken';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH);
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [favLoading, setFavLoading] = useState(false);
  const debounceTimer = useRef(null);

  // load favorites from localStorage on first render
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('recipeFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  // save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // fetch recipes based on searchTerm and veg filter
  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError(null);

      try {
        let url;
        if (showVegOnly) {
          // fetch vegetarian recipes from the category filter endpoint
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
    }
  }, [searchTerm, showVegOnly, showFavorites]);

  // fetch full details for favorite recipes
  useEffect(() => {
    const fetchFavoriteRecipes = async () => {
      if (!showFavorites || favorites.length === 0) {
        setFavoriteRecipes([]);
        return;
      }

      setFavLoading(true);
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
        setFavLoading(false);
      }
    };

    fetchFavoriteRecipes();
  }, [showFavorites, favorites]);

  // debounced search handler — waits 300ms after last keystroke
  const handleSearch = useCallback((term) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // exit favorites view when user starts searching
    setShowFavorites(false);

    debounceTimer.current = setTimeout(() => {
      if (term === '') {
        setSearchTerm(DEFAULT_SEARCH);
      } else {
        setSearchTerm(term);
      }
    }, 300);
  }, []);

  const handleShowDetails = async (recipe) => {
    // if recipe data is limited (from filter endpoint), fetch full details
    if (!recipe.strInstructions) {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`
        );
        const data = await response.json();
        if (data.meals && data.meals[0]) {
          setSelectedRecipe(data.meals[0]);
          return;
        }
      } catch (err) {
        // fall through to show what we have
      }
    }
    setSelectedRecipe(recipe);
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  const handleToggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleToggleVeg = () => {
    setShowFavorites(false); // exit favorites when toggling veg
    setShowVegOnly(!showVegOnly);
  };

  const handleToggleFavorites = () => {
    setShowFavorites(!showFavorites);
    if (!showFavorites) {
      setShowVegOnly(false); // exit veg filter when viewing favorites
    }
  };

  // determine which recipes to display
  const displayRecipes = showFavorites ? favoriteRecipes : recipes;
  const isLoading = showFavorites ? favLoading : loading;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍲 Recipe Finder</h1>
        <p className="subtitle">Find tasty recipes by searching for any ingredient or dish</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      <div className="controls">
        <label className="veg-filter">
          <input
            type="checkbox"
            checked={showVegOnly}
            onChange={handleToggleVeg}
            disabled={showFavorites}
          />
          🥬 Vegetarian Only
        </label>
        <button
          className={`fav-toggle ${showFavorites ? 'fav-active' : ''}`}
          onClick={handleToggleFavorites}
        >
          {showFavorites ? '✕ Close Favorites' : `❤️ ${favorites.length} Favorites`}
        </button>
      </div>

      {/* favorites view banner */}
      {showFavorites && (
        <div className="favorites-banner">
          <div className="favorites-banner-icon">❤️</div>
          <h2>Your Favorite Recipes</h2>
          <p>{favorites.length === 0 ? 'No favorites yet — start adding some!' : `${favorites.length} saved recipe${favorites.length !== 1 ? 's' : ''}`}</p>
        </div>
      )}

      {/* vegetarian filter banner */}
      {showVegOnly && !showFavorites && (
        <div className="veg-banner">
          <span>🥬</span>
          <p>Showing vegetarian recipes</p>
        </div>
      )}

      {/* conditional rendering for different states */}
      {isLoading && <Loader />}

      {error && <div className="error-box">{error}</div>}

      {!isLoading && !error && displayRecipes.length === 0 && (
        <div className="empty-state">
          {showFavorites ? (
            <p>💔 No favorites yet. Go back and heart some recipes!</p>
          ) : (
            <p>😕 No recipes found. Try a different search term!</p>
          )}
        </div>
      )}

      {!isLoading && !error && displayRecipes.length > 0 && (
        <div className={`recipes-grid ${showFavorites ? 'favorites-grid' : ''}`}>
          {displayRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              isFavorite={favorites.includes(recipe.idMeal)}
              onToggleDetails={handleShowDetails}
              onToggleFavorite={handleToggleFavorite}
              isFavoritesView={showFavorites}
            />
          ))}
        </div>
      )}

      {/* popup modal for recipe details */}
      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
