import { useEffect, useMemo, useState } from "react";
import { request } from "../api/client";
import RecipeForm, { buildEmptyRecipe } from "../components/RecipeForm";
import { useAuth } from "../context/AuthContext";

const RecipesPage = () => {
  const { isAuthenticated, token, user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [form, setForm] = useState(buildEmptyRecipe());
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadRecipes = async () => {
    setLoading(true);
    try {
      const data = await request("/recipes");
      setRecipes(data);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  const myRecipes = useMemo(() => recipes.filter((recipe) => recipe.owner?._id === user?._id), [recipes, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await request(editingId ? `/recipes/${editingId}` : "/recipes", {
        method: editingId ? "PUT" : "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      });

      setForm(buildEmptyRecipe());
      setEditingId(null);
      await loadRecipes();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  const startEdit = (recipe) => {
    setEditingId(recipe._id);
    setForm({
      title: recipe.title,
      description: recipe.description,
      category: recipe.category,
      prepTime: recipe.prepTime,
      servings: recipe.servings,
      ingredients: recipe.ingredients.join(", "),
      steps: recipe.steps.join(", "),
      tags: recipe.tags.join(", "),
      nutrition: recipe.nutrition
    });
  };

  const handleDelete = async (id) => {
    try {
      await request(`/recipes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      await loadRecipes();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <section className="stack-xl">
      <section className="hero-banner">
        <div>
          <p className="eyebrow">Clean Eating</p>
          <h1>Recipes, meal tracking, analytics, and smarter health insights in one place.</h1>
          <p>
            Guests can explore the complete recipe library. After login, each user can create,
            update, and manage only their own recipes and meal logs.
          </p>
        </div>
        <div className="highlight-card">
          <span>Public access</span>
          <strong>{recipes.length}</strong>
          <p>recipes available for browsing right now</p>
        </div>
      </section>

      {error && <p className="error-banner">{error}</p>}

      {isAuthenticated && (
        <RecipeForm
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
          editingId={editingId}
          onCancel={() => {
            setEditingId(null);
            setForm(buildEmptyRecipe());
          }}
        />
      )}

      {isAuthenticated && (
        <section className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">My Recipes</p>
              <h2>Your editable collection</h2>
            </div>
            <span>{myRecipes.length} owned recipes</span>
          </div>
          <div className="recipe-grid">
            {myRecipes.length === 0 && <p>Create your first recipe to start building your collection.</p>}
            {myRecipes.map((recipe) => (
              <article className="recipe-card owned" key={recipe._id}>
                <div className="recipe-card-top">
                  <span className="pill">{recipe.category}</span>
                  <span>{recipe.prepTime} min</span>
                </div>
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <div className="recipe-actions">
                  <button className="ghost-button" onClick={() => startEdit(recipe)} type="button">
                    Edit
                  </button>
                  <button className="danger-button" onClick={() => handleDelete(recipe._id)} type="button">
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recipe Library</p>
            <h2>Browse every recipe</h2>
          </div>
          {!isAuthenticated && <span>Login to create or edit your own recipes</span>}
        </div>

        {loading ? (
          <p>Loading recipes...</p>
        ) : (
          <div className="recipe-grid">
            {recipes.map((recipe) => {
              const isOwner = recipe.owner?._id === user?._id;
              return (
                <article className="recipe-card" key={recipe._id}>
                  <div className="recipe-card-top">
                    <span className="pill">{recipe.category}</span>
                    <span>{recipe.prepTime} min</span>
                  </div>
                  <h3>{recipe.title}</h3>
                  <p>{recipe.description}</p>
                  <dl className="nutrition-row">
                    <div>
                      <dt>Calories</dt>
                      <dd>{recipe.nutrition.calories}</dd>
                    </div>
                    <div>
                      <dt>Protein</dt>
                      <dd>{recipe.nutrition.protein}g</dd>
                    </div>
                    <div>
                      <dt>Carbs</dt>
                      <dd>{recipe.nutrition.carbs}g</dd>
                    </div>
                  </dl>
                  <p className="meta-text">{recipe.owner ? `Created by ${recipe.owner.name}` : "Public recipe"}</p>
                  <div className="tag-row">
                    {recipe.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {!isOwner && <p className="muted-note">Read only unless you are the owner.</p>}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </section>
  );
};

export default RecipesPage;
