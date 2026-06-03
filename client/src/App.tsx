import "./App.css";
import ProductSection from "./ProductSection";
import { fetchApi } from "./Infrastructure/fetchApi";

function App() {
  return <ProductSection api={fetchApi} />;
}

export default App;
