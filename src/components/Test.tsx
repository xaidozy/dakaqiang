import { use, useContext, useEffect, useState } from 'react'
import { observer, useLocalObservable } from 'mobx-react-lite'

// export const Test = observer(() => {
// 	// const [count, setCount] = useState(0)
// 	const store = useLocalObservable(() => ({
// 		nmb: 1,
// 		obj: { a: 1, b: 2 },
// 		// b: () => store.obj.b, 这病不是响应式的?
// 		get a() {
// 			return this.obj.a
// 		},
// 		get double() {
// 			return this.nmb * 2
// 		},
// 	}))
// 	useEffect(() => {
// 		setTimeout(() => {
// 			store.nmb = 5
// 		}, 5000)
// 	}, [])
// 	return (
// 		<div
// 			className={`text-3xl
// 				text-center
// 				border-green-400 bg-amber-600 border-2 text-red-300
// 				odd:bg-amber-200
// 				`}
// 		>
// 			Test Component {store.nmb} double is {store.double}
// 		</div>
// 	)
// })

export function Test() {
	return <div>Test Component</div>
}
