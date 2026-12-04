
import './App.css'

const drivers = [
  { pos: 1, name: 'Max Verstappen', team: 'Red Bull Racing', pts: 437, color: '#3671C6' },
  { pos: 2, name: 'Lando Norris', team: 'McLaren', pts: 374, color: '#FF8000' },
  { pos: 3, name: 'Charles Leclerc', team: 'Ferrari', pts: 356, color: '#E80020' },
  { pos: 4, name: 'Oscar Piastri', team: 'McLaren', pts: 292, color: '#FF8000' },
  { pos: 5, name: 'Carlos Sainz', team: 'Ferrari', pts: 290, color: '#E80020' },
]

const teams = [
  { name: 'McLaren', color: '#FF8000', drivers: 'Norris / Piastri' },
  { name: 'Ferrari', color: '#E80020', drivers: 'Leclerc / Sainz' },
  { name: 'Red Bull Racing', color: '#3671C6', drivers: 'Verstappen / Perez' },
  { name: 'Mercedes', color: '#27F4D2', drivers: 'Hamilton / Russell' },
]

function App() {
  return (
    <div className="app">
      <nav>
        <h2><span>F1</span> RACING HUB</h2>
        <div className="navlinks">
          <a href="#home">Home</a>
          <a href="#standings">Standings</a>
          <a href="#teams">Teams</a>
        </div>
        <div className="live">RACE SEASON</div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">THE WORLD OF RACING</p>
          <h1>BUILT FOR<br/><span>THE FAST.</span></h1>
          <p className="sub">
            The ultimate Formula 1 dashboard.
            Drivers, teams and racing action in one place.
          </p>
          <a className="cta" href="#standings">EXPLORE STANDINGS ↗</a>
        </div>
        <div className="hero-number">01</div>
      </section>

      <section className="stats">
        <div><small>WORLD CHAMPIONSHIP</small><h2>FORMULA 1</h2></div>
        <div><small>GLOBAL TEAMS</small><h2>10</h2></div>
        <div><small>ELITE DRIVERS</small><h2>20</h2></div>
        <div><small>FULL THROTTLE</small><h2>100%</h2></div>
      </section>

      <section className="section" id="standings">
        <div className="section-head">
          <div><p className="eyebrow">THE GRID</p><h2>DRIVER <span>STANDINGS</span></h2></div>
          <span className="tag">CHAMPIONSHIP</span>
        </div>
        <div className="driver-list">
          {drivers.map(driver => (
            <div className="driver" key={driver.pos}>
              <b className="position">{String(driver.pos).padStart(2, '0')}</b>
              <div className="stripe" style={{background: driver.color}} />
              <div className="driver-info">
                <h3>{driver.name}</h3>
                <small>{driver.team}</small>
              </div>
              <b className="points">{driver.pts} <small>PTS</small></b>
            </div>
          ))}
        </div>
        <p className="disclaimer">DEMO DATA · NOT LIVE CHAMPIONSHIP RESULTS</p>
      </section>

      <section className="section" id="teams">
        <div className="section-head">
          <div><p className="eyebrow">CONSTRUCTORS</p><h2>BUILT TO <span>WIN.</span></h2></div>
        </div>
        <div className="teams">
          {teams.map(team => (
            <div className="team" key={team.name}>
              <div className="team-stripe" style={{background:team.color}}/>
              <h3>{team.name}</h3>
              <p>{team.drivers}</p>
              <span>F1 RACING TEAM</span>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <h2><span>F1</span> RACEHUB</h2>
        <p>ENGINEERED FOR SPEED. POWERED BY DEVOPS.</p>
        <small>Academic DevOps Mini Project · 2026</small>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

export default App
