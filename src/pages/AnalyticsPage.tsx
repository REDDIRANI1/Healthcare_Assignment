import { useAppSelector } from "../hooks";

export function AnalyticsPage() {
  const records = useAppSelector((state) => state.patients.records);

  const counts = {
    Critical: records.filter((item) => item.status === "Critical").length,
    Stable: records.filter((item) => item.status === "Stable").length,
    Discharged: records.filter((item) => item.status === "Discharged").length,
  };

  const total = records.length || 1;

  return (
    <section>
      <h1>Analytics</h1>
      <div className="analytics-list">
        {Object.entries(counts).map(([label, value]) => {
          const width = Math.round((value / total) * 100);
          return (
            <div className="analytics-row" key={label}>
              <div className="analytics-label">
                <span>{label}</span>
                <span>{value}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${width}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
