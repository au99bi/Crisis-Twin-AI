
import { useState } from 'react'
import './App.css'
import DisasterMap from './DisasterMap'
import DigitalTwin from './DigitalTwin'

const agents = [
  { name: 'Weather Intelligence', icon: '🌦️', status: 'Active', detail: 'Rainfall and weather monitoring' },
  { name: 'Geospatial Analysis', icon: '🗺️', status: 'Active', detail: 'Terrain and affected locations' },
  { name: 'Flood Prediction', icon: '🌊', status: 'Active', detail: 'Machine learning risk analysis' },
  { name: 'Infrastructure', icon: '🏗️', status: 'Active', detail: 'Infrastructure vulnerability' },
  { name: 'Resource Allocation', icon: '🚑', status: 'Ready', detail: 'Emergency team optimization' },
  { name: 'Emergency Response', icon: '🛡️', status: 'Ready', detail: 'Response recommendations' },
]

const initialAreas = [
  { name: 'Area Alpha', risk: 'High', teams: 4, demand: 6 },
  { name: 'Area Bravo', risk: 'Medium', teams: 3, demand: 3 },
  { name: 'Area Charlie', risk: 'Critical', teams: 2, demand: 5 },
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [rainfall, setRainfall] = useState(120)
  const [simulated, setSimulated] = useState(false)
  const [allocated, setAllocated] = useState(false)

  const risk = rainfall >= 180 ? 'Critical' : rainfall >= 120 ? 'High' : rainfall >= 60 ? 'Moderate' : 'Low'

  const navigation = [
    { section: 'MAIN MENU', items: ['Overview', 'Flood Monitoring', 'Digital Twin', 'AI Agents'] },
    { section: 'OPERATIONS', items: ['Resource Allocation', 'Emergency Reports'] },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CrisisTwin<span>AI</span></h2>
            <small>INTELLIGENCE PLATFORM</small>
          </div>
        </div>

        <div className="system-label">WORKSPACE</div>

        {navigation.map((group) => (
          <div className="nav-group" key={group.section}>
            <p className="nav-heading">{group.section}</p>
            {group.items.map((item) => (
              <button
                key={item}
                className={`nav-item ${activePage === item ? 'selected' : ''}`}
                onClick={() => setActivePage(item)}
              >
                <span className="nav-symbol">
                  {{
                    Overview: '◫',
                    'Flood Monitoring': '◉',
                    'Digital Twin': '◇',
                    'AI Agents': '✳',
                    'Resource Allocation': '⇄',
                    'Emergency Reports': '▤',
                  }[item]}
                </span>
                {item}
                {item === 'Flood Monitoring' && <span className="nav-alert" />}
              </button>
            ))}
          </div>
        ))}

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot" />
            <div>
              <strong>System Operational</strong>
              <small>All core modules ready</small>
            </div>
          </div>
          <div className="sidebar-footer">CRISISTWIN AI · DEMO ENVIRONMENT</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace <span>/</span> {activePage}</div>
            <h1>{activePage}</h1>
          </div>
          <div className="topbar-right">
            <div className="live-indicator"><span /> DEMO MODE</div>
            <div className="profile">
              <div className="avatar">CT</div>
              <div><strong>Control Center</strong><small>Administrator</small></div>
            </div>
          </div>
        </header>

        {activePage === 'Digital Twin' ? (
          <DigitalTwin />
        ) : (
          <>
            <section className="welcome-row">
              <div>
                <h2>Disaster Intelligence Overview</h2>
                <p>Monitor, predict and coordinate emergency response operations.</p>
              </div>
              <div className="updated-label"><span /> Dashboard ready</div>
            </section>

            <section className="metrics-grid">
              <div className="metric-card">
                <div className="metric-top"><span>ACTIVE INCIDENTS</span><span className="metric-icon red">⚠</span></div>
                <div className="metric-value">08</div>
                <div className="metric-foot"><span className="red-text">● 3 high priority</span><span>Demo data</span></div>
              </div>
              <div className="metric-card">
                <div className="metric-top"><span>AREAS MONITORED</span><span className="metric-icon blue">⌖</span></div>
                <div className="metric-value">24</div>
                <div className="metric-foot"><span className="blue-text">Live monitoring view</span><span>Demo data</span></div>
              </div>
              <div className="metric-card">
                <div className="metric-top"><span>RESCUE TEAMS</span><span className="metric-icon green">✚</span></div>
                <div className="metric-value">32</div>
                <div className="metric-foot"><span className="green-text">24 available</span><span>Demo data</span></div>
              </div>
              <div className="metric-card">
                <div className="metric-top"><span>AI AGENTS ONLINE</span><span className="metric-icon purple">✳</span></div>
                <div className="metric-value">06<span className="metric-total"> / 06</span></div>
                <div className="metric-foot"><span className="green-text">● All systems ready</span><span>Demo data</span></div>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel map-panel">
                <div className="panel-heading">
                  <div><h3>Disaster Monitoring</h3><p>Illustrative regional situation map</p></div>
                  <span className="panel-tag"><span /> MONITORING</span>
                </div>
                <DisasterMap />
                <div className="map-bottom">
                  <div><strong>24</strong><span>Monitored locations</span></div>
                  <div><strong>08</strong><span>Flagged incidents</span></div>
                  <div><strong>03</strong><span>Priority zones</span></div>
                </div>
              </div>

              <div className="panel risk-panel">
                <div className="panel-heading">
                  <div><h3>Flood Risk Assessment</h3><p>Machine learning prediction preview</p></div>
                  <span className="mini-icon">⌁</span>
                </div>
                <div className="risk-score">
                  <div className="risk-number">78<span>/100</span></div>
                  <span className="risk-badge">HIGH RISK</span>
                </div>
                <div className="risk-meter"><div /></div>
                <div className="risk-scale"><span>LOW</span><span>MODERATE</span><span>HIGH</span><span>CRITICAL</span></div>
                <div className="risk-divider" />
                <div className="risk-factor"><span>🌧️ Rainfall intensity</span><strong>Elevated</strong></div>
                <div className="risk-factor"><span>⛰️ Terrain exposure</span><strong>Moderate</strong></div>
                <div className="risk-factor"><span>💧 Water accumulation</span><strong>High</strong></div>
                <p className="demo-note">Illustrative score only. Connect the trained ML model for real predictions.</p>
              </div>
            </section>

            <section className="content-grid lower-grid">
              <div className="panel simulator-panel">
                <div className="panel-heading">
                  <div><h3>Rainfall Scenario Simulator</h3><p>Explore hypothetical rainfall conditions</p></div>
                  <span className="sim-icon">↗</span>
                </div>
                <div className="rainfall-reading">
                  <div><span>RAINFALL INPUT</span><strong>{rainfall} <small>mm</small></strong></div>
                  <div className={`scenario-risk ${risk.toLowerCase()}`}>{risk} risk</div>
                </div>
                <input
                  className="rain-slider"
                  type="range"
                  min="0"
                  max="250"
                  step="5"
                  value={rainfall}
                  onChange={(event) => {
                    setRainfall(Number(event.target.value))
                    setSimulated(false)
                  }}
                />
                <div className="slider-labels"><span>0 mm</span><span>125 mm</span><span>250 mm</span></div>
                <div className="scenario-box">
                  <div><span className="scenario-dot" /><strong>Scenario assessment</strong></div>
                  <p>
                    {risk === 'Critical' ? 'Extreme rainfall scenario. Immediate emergency preparedness is recommended.' :
                      risk === 'High' ? 'High rainfall scenario. Review vulnerable zones and prepare response teams.' :
                        risk === 'Moderate' ? 'Moderate rainfall scenario. Continue monitoring and review local conditions.' :
                          'Low rainfall scenario. Maintain routine monitoring and preparedness.'}
                  </p>
                </div>
                <button className="primary-button" onClick={() => setSimulated(true)}>
                  {simulated ? '✓ Scenario Evaluated' : 'Run Simulation →'}
                </button>
                {simulated && <p className="success-message">Hypothetical scenario evaluated successfully. No live forecast was generated.</p>}
              </div>

              <div className="panel agents-panel">
                <div className="panel-heading">
                  <div><h3>Multi-Agent AI System</h3><p>Six specialized intelligence agents</p></div>
                  <span className="agent-count">06 AGENTS</span>
                </div>
                <div className="agent-list">
                  {agents.map((agent) => (
                    <div className="agent-row" key={agent.name}>
                      <div className="agent-icon">{agent.icon}</div>
                      <div className="agent-info"><strong>{agent.name}</strong><small>{agent.detail}</small></div>
                      <span className={`agent-status ${agent.status.toLowerCase()}`}><i />{agent.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="panel allocation-panel">
              <div className="panel-heading">
                <div><h3>Smart Resource Allocation</h3><p>Illustrative emergency team distribution across affected areas</p></div>
                <button className="secondary-button" onClick={() => setAllocated(!allocated)}>
                  {allocated ? 'Reset allocation' : 'Optimize allocation →'}
                </button>
              </div>
              <div className="allocation-table">
                <div className="allocation-row table-head"><span>AREA</span><span>RISK LEVEL</span><span>TEAMS ASSIGNED</span><span>TEAM DEMAND</span><span>STATUS</span></div>
                {initialAreas.map((area) => {
                  const teams = allocated ? Math.min(area.demand, area.teams + (area.name === 'Area Charlie' ? 2 : 0)) : area.teams
                  return (
                    <div className="allocation-row" key={area.name}>
                      <strong>{area.name}</strong>
                      <span><i className={`risk-dot ${area.risk.toLowerCase()}`} />{area.risk}</span>
                      <strong>{teams} teams</strong>
                      <span>{area.demand} teams</span>
                      <span className={teams >= area.demand ? 'assigned' : 'pending'}>{teams >= area.demand ? 'Covered' : 'Needs support'}</span>
                    </div>
                  )
                })}
              </div>
              {allocated && <p className="success-message">Demo allocation updated. Connect OR-Tools API for actual optimization.</p>}
            </section>

            <footer className="footer">
              <span>© 2026 CrisisTwin AI · Predict. Simulate. Protect.</span>
              <span>Prototype dashboard · Demonstration data</span>
            </footer>
          </>
        )}
      </main>
    </div>
  )
}

export default App
