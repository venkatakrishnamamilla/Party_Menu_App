
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 
import MenuPage from './pages/MenuPage';
import IngredientDetailPage from './pages/IngredientDetailPage';


function App() {
  return (
    <div className="App">
     <Router>
      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/ingredients/:id" element={<IngredientDetailPage />} />
      </Routes>
    </Router>

    </div>
  );
}

export default App;
