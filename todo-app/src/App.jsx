import React from 'react'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard';
const App = () => {
  return (
<>
<Navbar />
<div className='app-layout'>
  <Sidebar />
  <main className="main-content">
          <Dashboard />
        </main>
</div>


</>
   

  )
}

export default App