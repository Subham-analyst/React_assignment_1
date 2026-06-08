import ProductCard from './components/ProductCard'
import './App.css'

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2500 },
  { id: 4, name: "Smartwatch", price: 8000 },
  { id: 5, name: "Tablet", price: 30000 },
  { id: 6, name: "Keyboard", price: 1500 },
  { id: 7, name: "Mouse", price: 800 },
  { id: 8, name: "Monitor", price: 15000 }
]

function App() {
  return (
    <div className="app">
      <h1>Product Cards</h1>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default App
