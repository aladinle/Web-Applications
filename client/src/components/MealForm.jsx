const MealForm = ({ recipes, form, setForm, onSubmit, editingId, onCancel }) => (
  <form className="panel" onSubmit={onSubmit}>
    <div className="section-heading">
      <div>
        <p className="eyebrow">Meal Logger</p>
        <h2>{editingId ? "Update your meal entry" : "Track a new meal"}</h2>
      </div>
      {editingId && (
        <button className="ghost-button" onClick={onCancel} type="button">
          Cancel
        </button>
      )}
    </div>

    <div className="grid-two">
      <label className="field">
        <span>Meal Type</span>
        <select value={form.mealType} onChange={(event) => setForm({ ...form, mealType: event.target.value })}>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Snack</option>
        </select>
      </label>

      <label className="field">
        <span>Consumed At</span>
        <input type="datetime-local" value={form.consumedAt} onChange={(event) => setForm({ ...form, consumedAt: event.target.value })} required />
      </label>
    </div>

    <div className="grid-two">
      <label className="field">
        <span>Link Recipe</span>
        <select value={form.recipe} onChange={(event) => setForm({ ...form, recipe: event.target.value })}>
          <option value="">None</option>
          {recipes.map((recipe) => (
            <option key={recipe._id} value={recipe._id}>
              {recipe.title}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Meal Title</span>
        <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
      </label>
    </div>

    <div className="nutrition-grid">
      {["calories", "protein", "carbs", "fats", "hydration"].map((key) => (
        <label className="field" key={key}>
          <span>{key[0].toUpperCase() + key.slice(1)}</span>
          <input type="number" min="0" value={form[key]} onChange={(event) => setForm({ ...form, [key]: Number(event.target.value) })} />
        </label>
      ))}
    </div>

    <label className="field">
      <span>Notes</span>
      <textarea rows="3" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
    </label>

    <button className="primary-button" type="submit">
      {editingId ? "Update Meal" : "Save Meal"}
    </button>
  </form>
);

export const buildEmptyMeal = () => ({
  recipe: "",
  mealType: "Breakfast",
  title: "",
  consumedAt: new Date().toISOString().slice(0, 16),
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
  hydration: 0,
  notes: ""
});

export default MealForm;
