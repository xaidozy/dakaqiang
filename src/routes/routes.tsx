import { Routes, Route } from 'react-router-dom'
import { Home } from '../views/Home.tsx'
import { Me } from '../views/Me.tsx'
import React from 'react'
import { Layout } from '../components/Layout.tsx'

export default function AppRoutes() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<Home />} />
				<Route path="me" element={<Me />} />
			</Route>
			<Route path="*" element={<div>404 Not Found</div>} />
		</Routes>
	)
}
