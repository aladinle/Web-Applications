import { useEffect, useMemo, useState } from "react";
import { request } from "../api/client";
import RecipeForm, { buildEmptyRecipe } from "../components/RecipeForm";
import { useAuth } from "../context/AuthContext";

const RECIPES_PER_PAGE = 6;
const LEFT_CHEVRON = "\u2039";
const RIGHT_CHEVRON = "\u203A";
const DOUBLE_LEFT_CHEVRON = "\u00AB";
const DOUBLE_RIGHT_CHEVRON = "\u00BB";

const RecipesPage = () => {
  const { isAuthenticated, token, user } = useAuth();
  const [libraryRecipes, setLibraryRecipes] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [form, setForm] = useState(buildEmptyRecipe());
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: RECIPES_PER_PAGE,
    totalItems: 0,
    totalPages: 1,
    hasPreviousPage: false,
    hasNextPage: false
  });

  const loadRecipes = async (targetPage = page) => {
    setLoading(true);
    try {
      const libraryPromise = request(`/recipes?page=${targetPage}&limit=${RECIPES_PER_PAGE}`);
      const allRecipesPromise = isAuthenticated ? request("/recipes") : Promise.resolve(null);
      const [libraryData, allRecipesData] = await Promise.all([libraryPromise, allRecipesPromise]);

      setLibraryRecipes(libraryData.items);
      setPagination(libraryData.pagination);

      if (allRecipesData) {
        setAllRecipes(allRecipesData);
      } else {
        setAllRecipes(libraryData.items);
      }
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes(page);
  }, [page, isAuthenticated]);

  const myRecipes = useMemo(() => allRecipes.filter((recipe) => recipe.owner?._id === user?._id), [allRecipes, user]);
  const visiblePageNumbers = useMemo(() => {
    const totalPages = pagination.totalPages;
    const currentPage = pagination.page;

    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 2) {
      return [1, 2, 3];
    }

    if (currentPage >= totalPages - 1) {
      return [totalPages - 2, totalPages - 1, totalPages];
    }

    return [currentPage - 1, currentPage, currentPage + 1];
  }, [pagination.page, pagination.totalPages]);
  const paginationItems = useMemo(() => {
    const items = [];

    if (pagination.totalPages === 0) {
      return items;
    }

    if (visiblePageNumbers[0] > 1) {
      items.push(1);
    }

    if (visiblePageNumbers[0] > 2) {
      items.push("start-ellipsis");
    }

    visiblePageNumbers.forEach((pageNumber) => {
      if (!items.includes(pageNumber)) {
        items.push(pageNumber);
      }
    });

    const lastVisible = visiblePageNumbers[visiblePageNumbers.length - 1];
    if (lastVisible < pagination.totalPages - 1) {
      items.push("end-ellipsis");
    }

    if (lastVisible < pagination.totalPages) {
      items.push(pagination.totalPages);
    }

    return items;
  }, [pagination.totalPages, visiblePageNumbers]);
  const showingFrom = pagination.totalItems === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const showingTo = Math.min(pagination.page * pagination.limit, pagination.totalItems);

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
      await loadRecipes(page);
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
      const nextPage = libraryRecipes.length === 1 && page > 1 ? page - 1 : page;
      setPage(nextPage);
      await loadRecipes(nextPage);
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
          <strong>{pagination.totalItems}</strong>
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
          <>
            <div className="recipe-grid">
              {libraryRecipes.map((recipe) => {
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

            <div className="pagination-bar">
              <div className="pagination-actions">
                <button
                  className="pagination-nav"
                  disabled={!pagination.hasPreviousPage}
                  onClick={() => setPage(1)}
                  type="button"
                >
                  <span className="pagination-icon">{DOUBLE_LEFT_CHEVRON}</span>
                  <span>First</span>
                </button>
                <button
                  className="pagination-nav"
                  disabled={!pagination.hasPreviousPage}
                  onClick={() => setPage((current) => Math.max(current - 1, 1))}
                  type="button"
                >
                  <span className="pagination-icon">{LEFT_CHEVRON}</span>
                  <span>Previous</span>
                </button>
                <div className="pagination-pages">
                  {paginationItems.map((item) =>
                    typeof item === "number" ? (
                      <button
                        key={item}
                        className={item === pagination.page ? "pagination-number active-page" : "pagination-number"}
                        onClick={() => setPage(item)}
                        type="button"
                      >
                        {item}
                      </button>
                    ) : (
                      <span key={item} className="pagination-ellipsis">
                        ...
                      </span>
                    )
                  )}
                </div>
                <button
                  className="pagination-nav"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((current) => current + 1)}
                  type="button"
                >
                  <span>Next</span>
                  <span className="pagination-icon">{RIGHT_CHEVRON}</span>
                </button>
                <button
                  className="pagination-nav"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage(pagination.totalPages)}
                  type="button"
                >
                  <span>Last</span>
                  <span className="pagination-icon">{DOUBLE_RIGHT_CHEVRON}</span>
                </button>
              </div>
              <p className="pagination-summary">
                Showing {showingFrom}-{showingTo} of {pagination.totalItems} results
              </p>
            </div>
          </>
        )}
      </section>
    </section>
  );
};

export default RecipesPage;
