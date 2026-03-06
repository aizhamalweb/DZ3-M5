import styles from './ProductCard.module.css'

function ProductCard({ product }) {

    const randomImage = product.images[Math.floor(Math.random() * product.images.length)]

    const btnBuyNow = () => {
        console.log(product.id, product.name)
    }

  return (
    <div
        className={styles.card}>
            <img src={randomImage} alt={product.name} />
            <button onClick={btnBuyNow}>Buy now</button>
    </div>
  )
}

export default ProductCard