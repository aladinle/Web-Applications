import { useEffect, useMemo, useState } from "react";
import { request } from "../api/client";
import DashboardCharts from "../components/DashboardCharts";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { token, user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");

  const headers = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const data = await request("/analytics", { headers });
        setAnalytics(data);
      } catch (loadError) {
        setError(loadError.message);
      }
    };

    loadAnalytics();
  }, [headers]);

  if (error) {
    return <p className="error-banner">{error}</p>;
  }

  if (!analytics) {
    return <section className="panel">Loading dashboard...</section>;
  }

  const cards = [
    { label: "Meals Logged", value: analytics.summary.mealsLogged, suffix: "" },
    { label: "Active Days", value: analytics.summary.activeDays, suffix: "/7" },
    { label: "Avg Meal Calories", value: analytics.summary.averageCalories, suffix: " kcal" },
    { label: "Hydration", value: analytics.summary.totalHydration, suffix: " ml" }
  ];

  return (
    <section className="stack-xl">
      <section className="hero-banner compact">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>{user?.name}, here is your nutrition momentum.</h1>
          <p>
            Your dashboard summarizes the last seven days of meal tracking with calorie trends,
            macro balance, hydration, and quick health insight prompts.
          </p>
        </div>
      </section>

      <section className="metrics-grid">
        {cards.map((card) => (
          <article className="metric-card" key={card.label}>
            <span>{card.label}</span>
            <strong>
              {card.value}
              {card.suffix}
            </strong>
          </article>
        ))}
      </section>

      <DashboardCharts analytics={analytics} />

      <section className="panel insights-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Health Insights</p>
            <h2>Signals from your recent habits</h2>
          </div>
        </div>
        <div className="insights-list">
          {analytics.insights.length === 0 ? (
            <p>Log a few meals to unlock tailored insights.</p>
          ) : (
            analytics.insights.map((insight) => <article key={insight}>{insight}</article>)
          )}
        </div>
      </section>
    </section>
  );
};

export default DashboardPage;
