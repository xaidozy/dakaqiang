import { Link } from 'react-router-dom'
import AppRoutes from './routes/routes.tsx'

export function App() {
	return (
		<div className="min-h-screen flex flex-col">
			<header className="bg-[#333] text-white px-5 py-2.5 flex justify-between items-center">
				<div className="text-xl font-bold">打卡墙</div>
				<nav>
					<Link to="/" className="text-white no-underline mr-[15px]">
						Home
					</Link>
					<Link to="/me" className="text-white no-underline">
						Me
					</Link>
				</nav>
			</header>

			<main className="flex-1 w-full max-w-[800px] mx-auto">
				<AppRoutes />
			</main>
		</div>
	)
}
