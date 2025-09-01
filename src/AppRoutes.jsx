import React from 'react'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import NewPost from './pages/NewPost.jsx'
import { Route, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<App/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/new" element={<NewPost/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
    </Routes>
  )
}
