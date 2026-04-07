const AuthForm = ({
  title,
  subtitle,
  fields,
  onSubmit,
  submitLabel,
  values,
  setValues,
  error,
  loading
}) => (
  <section className="auth-layout">
    <div className="hero-card">
      <p className="eyebrow">Clean nutrition, clearer progress</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="stat-strip">
        <div>
          <strong>Recipes</strong>
          <span>Public library for every visitor</span>
        </div>
        <div>
          <strong>Tracking</strong>
          <span>Meals, hydration, and macro trends</span>
        </div>
        <div>
          <strong>Insights</strong>
          <span>Actionable health signals from your data</span>
        </div>
      </div>
    </div>

    <form className="auth-card" onSubmit={onSubmit}>
      <h2>{submitLabel}</h2>
      {error && <p className="error-banner">{error}</p>}
      {fields.map((field) => (
        <label key={field.name} className="field">
          <span>{field.label}</span>
          <input
            type={field.type}
            value={values[field.name]}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                [field.name]: event.target.value
              }))
            }
            placeholder={field.placeholder}
            required
          />
        </label>
      ))}

      <button className="primary-button full-width" disabled={loading} type="submit">
        {loading ? "Please wait..." : submitLabel}
      </button>
    </form>
  </section>
);

export default AuthForm;
