function RecipeCard({ recipe, isFavorite, onToggleDetails, onToggleFavorite, isFavoritesView }) {

    return (
        <div className={`recipe-card ${isFavoritesView ? 'favorite-card' : ''}`}>
            {isFavoritesView && <div className="fav-ribbon">❤️</div>}
            <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="recipe-img"
            />
            <div className="recipe-info">
                <h3>{recipe.strMeal}</h3>
                <p className="recipe-category">
                    {recipe.strCategory ? `${recipe.strCategory} • ` : ''}
                    {recipe.strArea || 'Vegetarian'}
                </p>

                <div className="recipe-actions">
                    <button
                        className="btn-details"
                        onClick={() => onToggleDetails(recipe)}
                    >
                        Show Details ▼
                    </button>
                    <button
                        className={`btn-fav ${isFavorite ? 'favorited' : ''}`}
                        onClick={() => onToggleFavorite(recipe.idMeal)}
                    >
                        {isFavorite ? '❤️ Favorited' : '🤍 Favorite'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RecipeCard;
