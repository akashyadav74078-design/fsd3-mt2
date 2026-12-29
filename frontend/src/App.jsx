import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import BrowseItems from './pages/BrowseItems';
import ItemDetails from './pages/ItemDetails';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/report" element={<ReportItem />} />
              <Route path="/browse" element={<BrowseItems />} />
              <Route path="/items/:id" element={<ItemDetails />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </div>
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>Campus Lost and Found Portal</span>
            <span className="footer-student">
              Submitted by: <strong>Akashh yadav</strong> | Roll No:{' '}
              <strong>2500320100127</strong>
            </span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
