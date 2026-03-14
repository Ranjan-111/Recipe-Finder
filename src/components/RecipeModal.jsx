import { useEffect } from 'react';

function RecipeModal({ recipe, onClose }) {

    // close modal on Escape key press
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        // prevent body scrolling while modal is open
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    // parse out ingredients from the meal object
    const getIngredients = () => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];
            if (ingredient && ingredient.trim() !== '') {
                ingredients.push({ ingredient: ingredient.trim(), measure: measure ? measure.trim() : '' });
            }
        }
        return ingredients;
    };

    // close when clicking the backdrop (not the modal content)
    const handleBackdropClick = (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            onClose();
        }
    };

    const ingredients = getIngredients();

    return (
        <div className="modal-overlay" onClick={handleBackdropClick}>
            <div className="modal-content">
                <button className="modal-close" onClick={onClose}>✕</button>

                <div className="modal-header">
                    <img
                        src={recipe.strMealThumb}
                        alt={recipe.strMeal}
                        className="modal-img"
                    />
                    <div className="modal-title-section">
                        <h2 className="modal-title">{recipe.strMeal}</h2>
                        <p className="modal-category">{recipe.strCategory} • {recipe.strArea}</p>
                    </div>
                </div>

                <div className="modal-body">
                    <h3>🧂 Ingredients</h3>
                    <div className="modal-ingredients-grid">
                        {ingredients.map((item, idx) => (
                            <div key={idx} className="ingredient-chip">
                                <span className="ingredient-measure">{item.measure}</span>
                                <span className="ingredient-name">{item.ingredient}</span>
                            </div>
                        ))}
                    </div>

                    <h3>📝 Instructions</h3>
                    <p className="modal-instructions">{recipe.strInstructions}</p>

                    {recipe.strYoutube && (
                        <a
                            href={recipe.strYoutube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="modal-youtube-link"
                        >
                            📺 Watch on YouTube
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RecipeModal;
