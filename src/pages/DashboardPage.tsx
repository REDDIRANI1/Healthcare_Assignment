import { useAppSelector } from "../hooks";

export function DashboardPage() {
  const records = useAppSelector((state) => state.patients.records);

  const totalPatients = records.length;
  const criticalCount = records.filter((item) => item.status === "Critical").length;
  const stableCount = records.filter((item) => item.status === "Stable").length;

  return (
    <section>
      <h1>Home Dashboard</h1>
      <div className="kpi-grid">
        <article className="kpi-card">
          <h3>Total Patients</h3>
          <p>{totalPatients}</p>
        </article>
        <article className="kpi-card">
          <h3>Critical Cases</h3>
          <p>{criticalCount}</p>
        </article>
        <article className="kpi-card">
          <h3>Stable Cases</h3>
          <p>{stableCount}</p>
        </article>
      </div>
    </section>
  );
}
