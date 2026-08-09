import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// We will build these page components in the next step!
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Amendments from './pages/Amendments';
import Process from './pages/Process';
import PowerShift from './pages/PowerShift';
import Compare from './pages/Compare';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* The Layout component wraps all our pages */}
        <Route path="/" element={<Layout />}>
          {/* The "index" route loads when the URL is exactly "/" */}
          <Route index element={<Home />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="amendments" element={<Amendments />} />
          <Route path="process" element={<Process />} />
          <Route path="power" element={<PowerShift />} />
          <Route path="compare" element={<Compare />} />
        </Route>
      </Routes>
    </Router>
  );
}