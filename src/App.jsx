import { } from 'react';
import SearchBar from './components/SearchBar';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import Loader from './components/Loader';
import './App.css';

import useFavorites from './hooks/useFavorites';
import useSearchTerm from './hooks/useSearchTerm';
import useUI from './hooks/useUI';
import useDebouncedSearch from './hooks/useDebouncedSearch';
import useRecipeSearch from './hooks/useRecipeSearch';
import useFavoriteDetails from './hooks/useFavoriteDetails';
import useModal from './hooks/useModal';

function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { searchTerm, setSearchTerm, DEFAULT_SEARCH } = useSearchTerm();
  const { showVegOnly, showFavorites, toggleVeg, toggleFavorites, setShowFavorites } = useUI();
  const debouncedSearch = useDebouncedSearch(setSearchTerm, () => setShowFavorites(false), DEFAULT_SEARCH);

  const { recipes, loading, error } = useRecipeSearch({ searchTerm, showVegOnly, showFavorites });
  const { favoriteRecipes, loading: favLoading, error: favError } = useFavoriteDetails({ favorites, showFavorites });
  const { selectedRecipe, handleShowDetails, handleCloseModal } = useModal();

  const displayRecipes = showFavorites ? favoriteRecipes : recipes;
  const isLoading = showFavorites ? favLoading : loading;
  const errorToShow = error || favError || null;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍲 Recipe Finder</h1>
        <p className="subtitle">Find tasty recipes by searching for any ingredient or dish</p>
      </header>

      <SearchBar onSearch={debouncedSearch} />

      <div className="controls">
        <label className="veg-filter">
          <input type="checkbox" checked={showVegOnly} onChange={toggleVeg} disabled={showFavorites} />
          🥬 Vegetarian Only
        </label>
        <button className={`fav-toggle ${showFavorites ? 'fav-active' : ''}`} onClick={toggleFavorites}>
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

      {errorToShow && <div className="error-box">{errorToShow}</div>}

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
              isFavorite={isFavorite(recipe.idMeal)}
              onToggleDetails={handleShowDetails}
              onToggleFavorite={toggleFavorite}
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
