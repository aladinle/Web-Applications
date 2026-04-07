const MiniBarChart = ({ data }) => {
  const maxValue = Math.max(...data.map((item) => item.calories), 1);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Calories by day</h3>
        <span>Last 7 days</span>
      </div>
      <div className="bar-chart">
        {data.map((item) => (
          <div className="bar-column" key={item.date}>
            <div className="bar-fill" style={{ height: `${Math.max((item.calories / maxValue) * 100, 6)}%` }} title={`${item.calories} kcal`} />
            <strong>{item.calories}</strong>
            <span>{item.date.slice(5)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const MacroChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Macro distribution</h3>
        <span>Protein, carbs, and fats</span>
      </div>
      <div className="macro-list">
        {data.map((item) => (
          <div className="macro-row" key={item.label}>
            <div className="macro-meta">
              <strong>{item.label}</strong>
              <span>{item.value} g</span>
            </div>
            <div className="macro-track">
              <div className={`macro-fill macro-${item.label.toLowerCase()}`} style={{ width: `${(item.value / total) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MealTypeChart = ({ data }) => {
  const entries = Object.entries(data);
  const total = entries.reduce((sum, [, count]) => sum + count, 0) || 1;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Meal mix</h3>
        <span>Distribution by meal type</span>
      </div>
      <div className="macro-list">
        {entries.map(([label, value]) => (
          <div className="macro-row" key={label}>
            <div className="macro-meta">
              <strong>{label}</strong>
              <span>{value} entries</span>
            </div>
            <div className="macro-track">
              <div className="macro-fill macro-meals" style={{ width: `${(value / total) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DashboardCharts = ({ analytics }) => (
  <section className="charts-grid">
    <MiniBarChart data={analytics.caloriesByDay} />
    <MacroChart data={analytics.macroDistribution} />
    <MealTypeChart data={analytics.mealTypeCounts} />
  </section>
);

export default DashboardCharts;
