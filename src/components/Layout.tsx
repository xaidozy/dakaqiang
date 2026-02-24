import { useOutlet } from 'react-router-dom'
import React from 'react'

export function Layout() {
	const currentOutlet = useOutlet() // 本来是为了页面切换动画做的嵌套路由 现在不要动画了
	return <div style={{ padding: '20px' }}>{currentOutlet}</div>
}
