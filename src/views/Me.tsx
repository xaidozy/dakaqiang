import React from 'react'

export function Me() {
	return (
		<div style={{ padding: '20px', textAlign: 'center' }}>
			<h1>关于我</h1>
			<p>这是一个简单的个人打卡墙项目。</p>
			<div
				style={{
					marginTop: '20px',
					padding: '20px',
					border: '1px solid #ccc',
					borderRadius: '5px',
					display: 'inline-block',
				}}
			>
				<p>👤 用户名：星火人</p>
				<p>📅 加入时间：2088-01-01</p>
				<p>📝 总打卡次数：-</p>
			</div>
		</div>
	)
}
