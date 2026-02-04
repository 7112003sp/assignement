import Upload from "./Upload";
import Dashboard from "./Dashboard";
import Records from "./Records";

export default function App() {
  return (
    <div className="container">
      <h1>Smart Reconciliation System</h1>

      <section>
        <Upload />
      </section>

      <section>
        <Dashboard />
      </section>

      <section>
        <Records />
      </section>
    </div>
  );
}
