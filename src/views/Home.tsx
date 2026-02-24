import React, { useState, useEffect } from 'react'

interface CheckInRecord {
	id: string
	date: string
	content: string
	mood: string
}

export function Home() {
	const [records, setRecords] = useState<CheckInRecord[]>([])
	const [view, setView] = useState<'add' | 'list' | 'search'>('add')
	const [newRecord, setNewRecord] = useState({ date: '', content: '', mood: '' })
	const [searchQuery, setSearchQuery] = useState('')
	const [message, setMessage] = useState('')

	useEffect(() => {
		const savedRecords = localStorage.getItem('checkInRecords')
		if (savedRecords) {
			try {
				setRecords(JSON.parse(savedRecords))
			} catch (e) {
				console.error('Failed to parse records', e)
			}
		}
	}, [])

	useEffect(() => {
		localStorage.setItem('checkInRecords', JSON.stringify(records))
	}, [records])

	const handleAddRecord = () => {
		if (!newRecord.date || !newRecord.content || !newRecord.mood) {
			alert('请填写完整信息！')
			return
		}
		const record: CheckInRecord = {
			id: Date.now().toString(),
			...newRecord,
		}
		setRecords([record, ...records])
		setNewRecord({ date: '', content: '', mood: '' })
		alert('打卡成功！')
		setView('list')
	}

	const handleClearRecords = () => {
		if (window.confirm('确定要清空所有记录吗？')) {
			setRecords([])
			alert('记录已清空')
		}
	}

	const handleDeleteRecord = (id: string) => {
		if (window.confirm('确定要删除这条记录吗？')) {
			setRecords(records.filter((r) => r.id !== id))
		}
	}

	const filteredRecords = records.filter((record) => record.content.includes(searchQuery))

	return (
		<div className="container">
			<h1 className="title">星火人的每日打卡墙</h1>

			<div className="menu">
				<button onClick={() => setView('add')} className="btn">
					1 添加打卡记录
				</button>
				<button onClick={() => setView('list')} className="btn">
					2 查看所有打卡记录
				</button>
				<button onClick={() => setView('search')} className="btn">
					3 搜索打卡记录
				</button>
				<button onClick={handleClearRecords} className="btn">
					4 清空全部记录
				</button>
			</div>

			<hr />

			<div className="content-area">
				{view === 'add' && (
					<div className="form-container">
						<h3>添加打卡记录</h3>
						<div className="form-group">
							<label>打卡日期：</label> <br />
							<input
								type="date"
								value={newRecord.date}
								onChange={(e) =>
									setNewRecord({ ...newRecord, date: e.target.value })
								}
								className="input-field"
							/>
						</div>
						<div className="form-group">
							<label>打卡内容：</label> <br />
							<textarea
								value={newRecord.content}
								onChange={(e) =>
									setNewRecord({ ...newRecord, content: e.target.value })
								}
								placeholder="今天完成了什么..."
								className="input-field"
								style={{ height: '80px' }}
							/>
						</div>
						<div className="form-group">
							<label>打卡心情：</label> <br />
							<input
								type="text"
								value={newRecord.mood}
								onChange={(e) =>
									setNewRecord({ ...newRecord, mood: e.target.value })
								}
								placeholder="状态"
								className="input-field"
							/>
						</div>
						<button onClick={handleAddRecord} className="action-btn">
							添加
						</button>
					</div>
				)}
				{view === 'list' && (
					<div>
						<h3>所有打卡记录</h3>
						{records.length === 0 ? (
							<p>暂无打卡记录</p>
						) : (
							<div className="list-container">
								{records.map((record) => (
									<div key={record.id} className="card">
										<h4>
											{record.date} {record.mood}
										</h4>
										<p>{record.content}</p>
										<button
											onClick={() => handleDeleteRecord(record.id)}
											style={{ marginTop: '10px' }}
										>
											删除
										</button>
									</div>
								))}
							</div>
						)}
					</div>
				)}
				{view === 'search' && (
					<div>
						<h3>搜索打卡记录</h3>
						<input
							type="text"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							placeholder="输入关键词..."
							className="input-field"
						/>
						<button style={{ marginLeft: '10px' }}>搜索</button>
						<div style={{ marginTop: '20px' }}>
							{searchQuery && filteredRecords.length === 0 && <p>未找到相关记录</p>}
							{filteredRecords.map((record) => (
								<div key={record.id} className="card">
									<h4>
										{record.date} {record.mood}
									</h4>
									<p>{record.content}</p>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	)
}
