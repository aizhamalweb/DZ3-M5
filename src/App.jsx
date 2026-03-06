
import data from "./data/products.json"
import ProductCard from "./components/ProductCard"

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap"}}>
      {data.products.map((product) => (
        <ProductCard
         key={product.id} 
         product={product}
         />
      ))}
    </div>
  )
}

export default App
