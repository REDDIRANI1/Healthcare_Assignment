import { setViewMode } from "../features/patients/patientsSlice";
import { useAppDispatch, useAppSelector } from "../hooks";
import type { Patient } from "../types";

function PatientCard({ patient }: { patient: Patient }) {
  return (
    <article className="patient-card">
      <h3>{patient.name}</h3>
      <p>{patient.condition}</p>
      <p>
        {patient.id} - Room {patient.room}
      </p>
      <span className={`status status-${patient.status.toLowerCase()}`}>
        {patient.status}
      </span>
    </article>
  );
}

function PatientRow({ patient }: { patient: Patient }) {
  return (
    <tr>
      <td>{patient.id}</td>
      <td>{patient.name}</td>
      <td>{patient.condition}</td>
      <td>{patient.doctor}</td>
      <td>{patient.room}</td>
      <td>{patient.status}</td>
    </tr>
  );
}

export function PatientsPage() {
  const dispatch = useAppDispatch();
  const { records, viewMode } = useAppSelector((state) => state.patients);

  return (
    <section>
      <div className="page-heading">
        <h1>Patient Details</h1>
        <div className="toggle-group">
          <button
            className={viewMode === "grid" ? "active" : ""}
            onClick={() => dispatch(setViewMode("grid"))}
          >
            Grid View
          </button>
          <button
            className={viewMode === "list" ? "active" : ""}
            onClick={() => dispatch(setViewMode("list"))}
          >
            List View
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="patient-grid">
          {records.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Condition</th>
                <th>Doctor</th>
                <th>Room</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((patient) => (
                <PatientRow key={patient.id} patient={patient} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
