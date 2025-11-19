import Hero from './components/Hero';
import About from './components/About';
import Gambling from './components/Gambling';
import DebtTicker from './components/DebtTicker';
import Diet from './components/Diet';
import Testimonials from './components/Testimonials';
import DrivingLicense from './components/DrivingLicense';
import Workout from './components/Workout';
import PetSimulator from './components/PetSimulator';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <DebtTicker />
      <Hero />
      <About />
      <PetSimulator />
      <DrivingLicense />
      <Workout />
      <Diet />
      <Gambling />
      <Testimonials />
      <footer>
        <p>&copy; 2025 Eetu Tapaninen. All rights reserved by the Bowl.</p>
        <p style={{ fontSize: '0.8rem', color: '#555' }}>Gambling can be addictive. But so is hygiene, apparently.</p>
      </footer>
    </div>
  )
}

export default App
