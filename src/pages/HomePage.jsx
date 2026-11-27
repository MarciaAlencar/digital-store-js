import tenis from "../assets/tenis preto1.jpg";
function HomePage() {
    return (
        <div>
<section className="hero">
        <div>
          <p>Melhores ofertas personalizadas</p>
          <h2>Queima de estoque Nike!</h2>
          <p>Encontre seus produtos favoritos</p>
          <button>Ver ofertas</button>
        </div>
        <div className="hero-image">
          <img src={tenis} alt="Tenis esportivo"/>
        </div>
      </section>
{/*Seção de coleções em destaque*/}
      <section className="collections">
    <h2>Coleções em destaque</h2>
    <div className="collection-list">
      <h3>Novos produtos</h3>
      <div className='products-grid'
      style={{backgroundColor: " #f5f5f5",
        minHeight: "300px" 
      }}>
        {[1,2,3,4,5,6,7,8].map(( _, index) => ( 
          <div className='product-card' key={index}>
            <img src={tenis} alt="Tenis esportivo"/>
            <h4>Tênis Esportivo</h4>
<div className="precos-relacionados">
  <span className="preco-antigo">R$ 200,00</span>
  <strong>R$ 100,00</strong>
</div>    
      </div>
        ))}
      </div>
      </div>
      
</section>

 
 
        </div>
    );
}
export default HomePage;