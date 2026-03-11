import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css' 
import Layout from './pages/Layout';


const Main = () => {
    return (
        <React.StrictMode> 
            <Layout/>
           </React.StrictMode> 
    );
}

// Render the Main component into the root DOM element.
ReactDOM.createRoot(document.getElementById('root')).render(<Main />)
