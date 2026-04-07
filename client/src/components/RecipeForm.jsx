const emptyNutrition = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
  fiber: 0
};

const RecipeForm = ({ form, setForm, onSubmit, editingId, onCancel }) => (
  <form className="panel recipe-form" onSubmit={onSubmit}>
    <div className="section-heading">
      <div>
        <p className="eyebrow">Recipe Studio</p>
        <h2>{editingId ? "Edit your recipe" : "Create a fresh recipe"}</h2>
      </div>
      {editingId && (
        <button className="ghost-button" onClick={onCancel} type="button">
          Cancel
        </button>
      )}
    </div>

    <div className="grid-two">
      <label className="field">
        <span>Title</span>
        <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
      </label>

      <label className="field">
        <span>Category</span>
        <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Snack</option>
        </select>
      </label>
    </div>

    <label className="field">
      <span>Description</span>
      <textarea rows="3" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
    </label>

    <div className="grid-two">
      <label className="field">
        <span>Prep Time (minutes)</span>
        <input type="number" min="1" value={form.prepTime} onChange={(event) => setForm({ ...form, prepTime: Number(event.target.value) })} />
      </label>
      <label className="field">
        <span>Servings</span>
        <input type="number" min="1" value={form.servings} onChange={(event) => setForm({ ...form, servings: Number(event.target.value) })} />
      </label>
    </div>

    <div className="grid-two">
      <label className="field">
        <span>Ingredients (comma separated)</span>
        <textarea rows="3" value={form.ingredients} onChange={(event) => setForm({ ...form, ingredients: event.target.value })} />
      </label>
      <label className="field">
        <span>Steps (comma separated)</span>
        <textarea rows="3" value={form.steps} onChange={(event) => setForm({ ...form, steps: event.target.value })} />
      </label>
    </div>

    <label className="field">
      <span>Tags (comma separated)</span>
      <input value={form.tags} onChange={(event) => setForm({ ...form, tags: event.target.value })} />
    </label>

    <div className="nutrition-grid">
      {Object.keys(emptyNutrition).map((key) => (
        <label key={key} className="field">
          <span>{key[0].toUpperCase() + key.slice(1)}</span>
          <input
            type="number"
            min="0"
            value={form.nutrition[key]}
            onChange={(event) =>
              setForm({
                ...form,
                nutrition: {
                  ...form.nutrition,
                  [key]: Number(event.target.value)
                }
              })
            }
          />
        </label>
      ))}
    </div>

    <button className="primary-button" type="submit">
      {editingId ? "Update Recipe" : "Save Recipe"}
    </button>
  </form>
);

export const buildEmptyRecipe = () => ({
  title: "",
  description: "",
  category: "Breakfast",
  prepTime: 15,
  servings: 1,
  ingredients: "",
  steps: "",
  tags: "",
  nutrition: { ...emptyNutrition }
});

export default RecipeForm;
