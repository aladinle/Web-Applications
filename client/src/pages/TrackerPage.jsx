import { useEffect, useMemo, useState } from "react";
import { request } from "../api/client";
import MealForm, { buildEmptyMeal } from "../components/MealForm";
import { useAuth } from "../context/AuthContext";

const TrackerPage = () => {
  const { token } = useAuth();
  const [meals, setMeals] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [form, setForm] = useState(buildEmptyMeal());
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const authHeaders = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const loadData = async () => {
    try {
      const [mealData, recipeData] = await Promise.all([
        request("/meals", { headers: authHeaders }),
        request("/recipes")
      ]);
      setMeals(mealData);
      setRecipes(recipeData);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await request(editingId ? `/meals/${editingId}` : "/meals", {
        method: editingId ? "PUT" : "POST",
        headers: authHeaders,
        body: JSON.stringify(form)
      });
      setForm(buildEmptyMeal());
      setEditingId(null);
      await loadData();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  const startEdit = (meal) => {
    setEditingId(meal._id);
    setForm({
      recipe: meal.recipe?._id || "",
      mealType: meal.mealType,
      title: meal.title,
      consumedAt: new Date(meal.consumedAt).toISOString().slice(0, 16),
      calories: meal.calories,
      protein: meal.protein,
      carbs: meal.carbs,
      fats: meal.fats,
      hydration: meal.hydration,
      notes: meal.notes
    });
  };

  const handleDelete = async (id) => {
    try {
      await request(`/meals/${id}`, {
        method: "DELETE",
        headers: authHeaders
      });
      await loadData();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <section className="stack-xl">
      {error && <p className="error-banner">{error}</p>}

      <MealForm
        recipes={recipes}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        editingId={editingId}
        onCancel={() => {
          setEditingId(null);
          setForm(buildEmptyMeal());
        }}
      />

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Meal History</p>
            <h2>Recent logs</h2>
          </div>
          <span>{meals.length} total entries</span>
        </div>
        <div className="tracker-list">
          {meals.length === 0 && <p>No meals logged yet. Add your first meal above.</p>}
          {meals.map((meal) => (
            <article className="tracker-card" key={meal._id}>
              <div className="tracker-head">
                <div>
                  <span className="pill">{meal.mealType}</span>
                  <h3>{meal.title}</h3>
                </div>
                <span>{new Date(meal.consumedAt).toLocaleString()}</span>
              </div>
              <dl className="nutrition-row">
                <div>
                  <dt>Calories</dt>
                  <dd>{meal.calories}</dd>
                </div>
                <div>
                  <dt>Protein</dt>
                  <dd>{meal.protein}g</dd>
                </div>
                <div>
                  <dt>Hydration</dt>
                  <dd>{meal.hydration}ml</dd>
                </div>
              </dl>
              {meal.notes && <p>{meal.notes}</p>}
              <div className="recipe-actions">
                <button className="ghost-button" onClick={() => startEdit(meal)} type="button">
                  Edit
                </button>
                <button className="danger-button" onClick={() => handleDelete(meal._id)} type="button">
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};

export default TrackerPage;
