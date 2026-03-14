import { useState } from 'react';

function useModal() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleCloseModal = () => setSelectedRecipe(null);

  const handleShowDetails = async (recipe) => {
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

  return { selectedRecipe, handleShowDetails, handleCloseModal };
}

export default useModal;
