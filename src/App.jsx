import { useMemo, useState } from "react";
import {
  HardHat, Calculator, Plus, Trash2, IndianRupee, Home,
  Users, TrendingUp, Package, RotateCcw
} from "lucide-react";

const initialMaterials = [
  { id: 1, name: "Cement", quantity: 500, unit: "bags", rate: 390 },
  { id: 2, name: "Steel", quantity: 2500, unit: "kg", rate: 68 },
  { id: 3, name: "Sand", quantity: 8, unit: "loads", rate: 6500 },
  { id: 4, name: "Bricks / Blocks", quantity: 8000, unit: "pieces", rate: 12 },
  { id: 5, name: "Aggregate", quantity: 5, unit: "loads", rate: 4800 },
  { id: 6, name: "Paint", quantity: 80, unit: "litres", rate: 240 },
  { id: 7, name: "Electrical", quantity: 1, unit: "lot", rate: 45000 },
  { id: 8, name: "Plumbing", quantity: 1, unit: "lot", rate: 35000 }
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(Number(value) || 0);

const colors = ["#f59e0b", "#2563eb", "#0f9f8f", "#8b5cf6", "#e56b6f", "#64748b", "#16a34a", "#d97706", "#0891b2", "#a855f7"];

export default function App() {
  const [projectName, setProjectName] = useState("My House Project");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState(1200);
  const [floors, setFloors] = useState(1);
  const [materials, setMaterials] = useState(initialMaterials);
  const [labour, setLabour] = useState(180000);
  const [other, setOther] = useState(50000);
  const [contingency, setContingency] = useState(8);

  const materialTotal = useMemo(
    () => materials.reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.rate) || 0), 0),
    [materials]
  );

  const subtotal = materialTotal + (Number(labour) || 0) + (Number(other) || 0);
  const contingencyAmount = subtotal * (Number(contingency) || 0) / 100;
  const total = subtotal + contingencyAmount;

  const breakdown = [
    ...materials.map((item) => ({
      name: item.name,
      value: (Number(item.quantity) || 0) * (Number(item.rate) || 0)
    })).filter((item) => item.value > 0),
    { name: "Labour", value: Number(labour) || 0 },
    { name: "Other expenses", value: Number(other) || 0 },
    { name: `Contingency (${contingency || 0}%)`, value: contingencyAmount }
  ].filter((item) => item.value > 0);

  const updateMaterial = (id, field, value) => {
    setMaterials((current) => current.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const addMaterial = () => {
    setMaterials((current) => [
      ...current,
      { id: Date.now(), name: "New material", quantity: 1, unit: "units", rate: 0 }
    ]);
  };

  const removeMaterial = (id) => {
    setMaterials((current) => current.filter((item) => item.id !== id));
  };

  const reset = () => {
    setProjectName("My House Project");
    setLocation("");
    setArea(1200);
    setFloors(1);
    setMaterials(initialMaterials);
    setLabour(180000);
    setOther(50000);
    setContingency(8);
  };

  const maxValue = Math.max(...breakdown.map((item) => item.value), 1);
  const chartGradient = (() => {
    let start = 0;
    const parts = breakdown.map((item, index) => {
      const end = start + (item.value / (total || 1)) * 100;
      const segment = `${colors[index % colors.length]} ${start}% ${end}%`;
      start = end;
      return segment;
    });
    return `conic-gradient(${parts.join(", ")})`;
  })();

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="BuildWise home">
          <span className="brand-icon"><HardHat size={22} /></span>
          <span>Build<span>Wise</span></span>
        </a>
        <nav className="top-nav">
          <a href="#estimator">Estimator</a>
          <a href="#breakdown">Cost breakdown</a>
        </nav>
        <div className="topbar-tag"><span className="live-dot" /> Frontend estimator</div>
      </header>

      <main id="top" className="page">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> SMART CONSTRUCTION PLANNING</div>
            <h1>Build with clarity.<br /><em>Budget with confidence.</em></h1>
            <p>Enter your material prices and project expenses. BuildWise calculates your estimated construction budget and shows where your money goes.</p>
            <a className="hero-button" href="#estimator"><Calculator size={17} /> Start estimating</a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="blueprint-grid" />
            <div className="house-shape">
              <div className="roof" />
              <div className="house-body">
                <div className="window window-one" />
                <div className="window window-two" />
                <div className="door" />
              </div>
              <div className="house-base" />
            </div>
            <div className="art-label"><TrendingUp size={15} /> Plan your project smarter</div>
          </div>
        </section>

        <section className="summary-grid" aria-label="Estimate summary">
          <article className="summary-card total-card">
            <div className="summary-top"><span className="summary-icon"><IndianRupee size={19} /></span><span className="summary-label">Estimated total</span></div>
            <div className="summary-value">{money(total)}</div>
            <div className="summary-note">Including {contingency || 0}% contingency</div>
          </article>
          <article className="summary-card">
            <div className="summary-top"><span className="summary-icon amber"><Package size={19} /></span><span className="summary-label">Material cost</span></div>
            <div className="summary-value">{money(materialTotal)}</div>
            <div className="summary-note">{materials.length} material items</div>
          </article>
          <article className="summary-card">
            <div className="summary-top"><span className="summary-icon green"><Users size={19} /></span><span className="summary-label">Labour cost</span></div>
            <div className="summary-value">{money(labour)}</div>
            <div className="summary-note">User-entered estimate</div>
          </article>
          <article className="summary-card">
            <div className="summary-top"><span className="summary-icon purple"><Home size={19} /></span><span className="summary-label">Built-up area</span></div>
            <div className="summary-value">{Number(area || 0).toLocaleString("en-IN")} <small>sq ft</small></div>
            <div className="summary-note">{floors} floor{Number(floors) === 1 ? "" : "s"}</div>
          </article>
        </section>

        <section className="section-heading" id="estimator">
          <div>
            <div className="eyebrow">PROJECT WORKSPACE</div>
            <h2>Construction cost estimator</h2>
            <p>Update the fields below to see your estimate recalculate instantly.</p>
          </div>
          <button className="reset-button" onClick={reset}><RotateCcw size={15} /> Reset values</button>
        </section>

        <div className="workspace">
          <div className="left-column">
            <section className="panel">
              <div className="panel-heading">
                <div className="panel-title-icon"><Home size={18} /></div>
                <div><h3>Project details</h3><p>Basic information about your house</p></div>
              </div>
              <div className="form-grid">
                <label className="field full">
                  <span>Project name</span>
                  <input value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="e.g. My Dream Home" />
                </label>
                <label className="field full">
                  <span>Project location</span>
                  <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, district or town" />
                </label>
                <label className="field">
                  <span>Built-up area (sq ft)</span>
                  <input type="number" min="0" value={area} onChange={(e) => setArea(e.target.value)} />
                </label>
                <label className="field">
                  <span>Number of floors</span>
                  <input type="number" min="1" value={floors} onChange={(e) => setFloors(e.target.value)} />
                </label>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading material-heading">
                <div className="panel-title-icon amber-bg"><Package size={18} /></div>
                <div><h3>Material costs</h3><p>Enter quantity and price for each material</p></div>
                <button className="add-button" onClick={addMaterial}><Plus size={16} /> Add material</button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Material</th><th>Quantity</th><th>Unit</th><th>Rate (₹)</th><th>Amount</th><th /></tr></thead>
                  <tbody>
                    {materials.map((item) => {
                      const amount = (Number(item.quantity) || 0) * (Number(item.rate) || 0);
                      return (
                        <tr key={item.id}>
                          <td><input className="table-input material-name" value={item.name} onChange={(e) => updateMaterial(item.id, "name", e.target.value)} /></td>
                          <td><input className="table-input numeric" type="number" min="0" value={item.quantity} onChange={(e) => updateMaterial(item.id, "quantity", e.target.value)} /></td>
                          <td><input className="table-input unit-input" value={item.unit} onChange={(e) => updateMaterial(item.id, "unit", e.target.value)} /></td>
                          <td><input className="table-input numeric" type="number" min="0" value={item.rate} onChange={(e) => updateMaterial(item.id, "rate", e.target.value)} /></td>
                          <td className="amount-cell">{money(amount)}</td>
                          <td><button className="delete-button" onClick={() => removeMaterial(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={15} /></button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="material-total"><span>Total material cost</span><strong>{money(materialTotal)}</strong></div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div className="panel-title-icon green-bg"><Users size={18} /></div>
                <div><h3>Additional expenses</h3><p>Add labour and other project expenses</p></div>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Labour cost (₹)</span>
                  <input type="number" min="0" value={labour} onChange={(e) => setLabour(e.target.value)} />
                </label>
                <label className="field">
                  <span>Other expenses (₹)</span>
                  <input type="number" min="0" value={other} onChange={(e) => setOther(e.target.value)} />
                </label>
                <label className="field">
                  <span>Contingency (%)</span>
                  <select value={contingency} onChange={(e) => setContingency(e.target.value)}>
                    <option value="0">0% – No allowance</option>
                    <option value="5">5%</option>
                    <option value="8">8%</option>
                    <option value="10">10%</option>
                    <option value="15">15%</option>
                  </select>
                </label>
              </div>
            </section>
          </div>

          <aside className="right-column" id="breakdown">
            <section className="panel estimate-panel">
              <div className="result-kicker"><span className="live-dot" /> LIVE ESTIMATE</div>
              <h3>Your project estimate</h3>
              <p className="estimate-project">{projectName || "Untitled project"}{location ? ` · ${location}` : ""}</p>
              <div className="big-total">{money(total)}</div>
              <div className="total-caption">Approximate total construction budget</div>
              <div className="estimate-divider" />
              <div className="cost-line"><span>Material cost</span><strong>{money(materialTotal)}</strong></div>
              <div className="cost-line"><span>Labour cost</span><strong>{money(labour)}</strong></div>
              <div className="cost-line"><span>Other expenses</span><strong>{money(other)}</strong></div>
              <div className="cost-line"><span>Contingency ({contingency || 0}%)</span><strong>{money(contingencyAmount)}</strong></div>
              <div className="estimate-divider" />
              <div className="cost-line final-line"><span>Estimated total</span><strong>{money(total)}</strong></div>
            </section>

            <section className="panel chart-panel">
              <div className="chart-title-row"><div><h3>Cost distribution</h3><p>How your budget is divided</p></div><span className="chart-badge">LIVE</span></div>
              {total > 0 && breakdown.length > 0 ? (
                <>
                  <div className="donut-wrap">
                    <div className="donut" style={{ background: chartGradient }}>
                      <div className="donut-hole"><strong>{money(total)}</strong><span>Total budget</span></div>
                    </div>
                  </div>
                  <div className="legend">
                    {breakdown.map((item, index) => (
                      <div className="legend-row" key={`${item.name}-${index}`}>
                        <span className="legend-name"><i style={{ background: colors[index % colors.length] }} />{item.name}</span>
                        <strong>{money(item.value)}</strong>
                      </div>
                    ))}
                  </div>
                </>
              ) : <div className="empty-chart">Enter an amount to display your cost graph.</div>}
            </section>

            <section className="panel bars-panel">
              <h3>Cost comparison</h3>
              <p>Largest expenses in your estimate</p>
              <div className="bar-list">
                {breakdown.slice().sort((a, b) => b.value - a.value).slice(0, 6).map((item, index) => (
                  <div className="bar-item" key={`${item.name}-bar`}>
                    <div className="bar-label"><span>{item.name}</span><strong>{money(item.value)}</strong></div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${(item.value / maxValue) * 100}%`, background: colors[breakdown.indexOf(item) % colors.length] }} /></div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <section className="note">
          <span className="note-icon">i</span>
          <p><strong>Planning estimate only.</strong> BuildWise calculates totals using the quantities and prices you enter. Actual construction costs and material requirements depend on drawings, structural design, soil conditions, local rates and site conditions. Verify quantities and estimates with a qualified civil engineer or contractor before construction.</p>
        </section>
        <footer><a className="footer-brand" href="#top"><HardHat size={17} /> BuildWise</a><span>Simple planning for better building decisions.</span><span>Frontend demo · Prices are user-entered</span></footer>
      </main>
    </div>
  );
}