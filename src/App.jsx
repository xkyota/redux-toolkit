import { useSelector } from 'react-redux';

function App() {
	const count = useSelector((state) => state.counter.value);

	return <h1>Now it's: {count}</h1>;
}

export default App;
