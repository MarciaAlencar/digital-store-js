import { useState } from 'react'
import './App.css'
import Produtos from './pages/produtos';
import Categorias from './pages/categorias';
import MeusPedidos from './pages/meusPedidos';
import tenis from "./assets/tenis preto1.jpg";
import Produto from './pages/produto';
import HomePage from "./pages/HomePage";

function App() {
  const [pagina, setPagina]=useState("home");
  const [produtoSelecionado,setProdutoSelecionado]=
  useState(null);

  return (

    <main className='store'>

{/*Cabeçalho e menu de navegação*/}
      <header className='header'>
        <div className='header-top'>
        <h1>Digital Store</h1>

        <div className='header-actions'>
          {pagina === "pedidos" ? (
    <>
        <span>Olá, Francisco</span>
        <span>👤</span>
        <span>{"\u{1F6D2}"}</span>
    </>
) : (
    <>
        <button>Cadastre-se</button>
        <button>Entrar</button>
        <span>{"\u{1F6D2}"}</span>
    </>
)}
          
         </div>
        </div>

        <nav>
         <a href='#' onClick={()=>setPagina("home")}>Home</a>
         <a href='#' onClick={()=>setPagina("produtos")}>Produtos</a>
         <a href='#' onClick={()=>setPagina("categorias")}>Categorias</a>
         <a href='#' onClick={()=>setPagina("pedidos")}>Meus Pedidos</a>
        </nav>
        
</header>  

      {/*Seção principal de ofertas*/}
      {pagina==="produtos" ? (<Produtos 
      onSelecionarProduto={(produto)=>
        {setProdutoSelecionado(produto);
          setPagina("produto");
        }}
        />
       ) 
       :pagina === "produto" ? (
       <Produto
       produto={produtoSelecionado} />
       )
      :pagina==="categorias" ? <Categorias/> 
      :pagina==="pedidos" ? <MeusPedidos/>:(
     <>   
<HomePage/>
 </> 
)}
<footer className="footer">
  <h2>Digital Store</h2>
  <p>Encontre os melhores produtos para você.</p>
  <p>Informações | Contato | Sobre nós</p>
  <p>© 2026 Digital Store. Todos os direitos reservados.</p>
</footer>

 </main>
 
  );
}
export default App