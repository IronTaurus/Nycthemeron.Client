import './App.css'
import Talents from './Components/Talents'
import CharacterSheet from './Components/CharacterSheet'
import TopMenu from './Components/TopMenu'
import Home from './Components/Home'
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from "react-router-dom";

// Layout component that always shows the TopMenu
function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top menu always visible */}
      <div className="fixed text-emerald-400 top-0 left-0 w-full shadow-md bg-gray-700 p-2 z-50 justify-items-center">
        <TopMenu />
      </div>

      {/* Page content */}
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper */}
        <Route path="/" element={<Layout />}>
          {/* Home */}
          <Route index element={<Home />} />

          {/* Other pages */}
          <Route path="characters" element={<CharacterSheet />} />
          <Route path="talents" element={<Talents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
