import tenisPreto from "../assets/tenis preto1.jpg";
const produtos=[
    {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
    
    {
       nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
     {
        nome: "Nike Air Max",
        marca: "Nike",
        precoAntigo: 200,
        precoAtual: 100,
        imagem: tenisPreto
    },
]
 
function Produtos( {onSelecionarProduto}) {
    return (
        
        <section>
            < div className="products-layout">

            <div className="products-sidebar">

           <div className="resultado-produtos">
            <h1>Resultado para tenis</h1>
            <p>- 389 produtos</p>
            </div>
           

             <aside className="product-filters">
          
            
                <h2>Filtrar por</h2>
 <h3>Marca</h3>
<label><input type="checkbox" /> Adidas</label>
<label><input type="checkbox" /> Balenciaga</label>
<label><input type="checkbox" /> CarSwis</label>
<label><input type="checkbox" /> Nike</label>
<label><input type="checkbox" /> Puma</label>

              <h3>Categoria</h3>
<label><input type="checkbox" defaultChecked /> Esporte e lazer</label>
<label><input type="checkbox" /> Casual</label>
<label><input type="checkbox" /> Utilitário</label>
<label><input type="checkbox" /> Corrida</label>  
     <h3>Gênero</h3>

<label><input type="checkbox" defaultChecked /> Masculino</label>
<label><input type="checkbox" defaultChecked /> Feminino</label>
<label><input type="checkbox" /> Unissex</label>
<h3>Estado</h3>

<label><input type="checkbox" /> Novo</label>
<label><input type="checkbox" /> Usado</label>
                
    </aside>
    </div>
                <div className="products-content">

        <div 
        className="product-list">
            {produtos.map((product, index) => (
                 <div 
                 key={index} 
                 className="product-card alinhado"
                 onClick={()=> onSelecionarProduto(product)}>
                    <img
                     src={product.imagem}
                    alt={product.nome} />
                    <h2>{product.nome}</h2>
                    <p>{product.marca}</p>
            <div className="precos-relacionados">
  <span className="preco-antigo">${product.precoAntigo}</span>
  <strong>${product.precoAtual}</strong>
</div>
            </div>
         
            ))}
            </div>      
       </div>
      </div>
        
        </section>
      );
}
export default Produtos;