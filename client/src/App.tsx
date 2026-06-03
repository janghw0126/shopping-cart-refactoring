import "./App.css";
import { fetchApi } from "./infrastructure/fetchApi";
import ProductSection from "./presentation/ProductSection";

function App() {
  return <ProductSection api={fetchApi} />;
}

export default App;
