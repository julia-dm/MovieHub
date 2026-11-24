import Home from './pages/Home'
import Header from './components/Header/Header'

import DiscoverPage from './pages/DiscoverPage'
import CollectionsPage from './pages/CollectionsPage'
import GanresPage from './pages/GanresPage'
import MoviePage from './pages/MoviePage/MoviePage'
import NotFound from './pages/NotFound'

import SearchPage from './pages/SearchPage/SearchPage'
import { Routes,Route } from 'react-router'
function App() {
 
  return (
     <div>
       <Header/>
<Routes>

    <Route path="/" element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={< MoviePage />} />
        <Route path="*" element={< NotFound />} />
        <Route path="/discover" element={< DiscoverPage />} />
        <Route path="/collections" element={< CollectionsPage />} />
        <Route path="/ganres" element={< GanresPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
      

  </div>
  )
}

export default App
