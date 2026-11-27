import tenis from "../assets/tenis preto1.jpg";
function MeusPedidos () {
    return (
    <div>
        <div className="meus-pedidos">
        
        
<div className="area-pedidos">
<aside className="menu-perfil">
    <h2>Meu Perfil</h2>
    <ul>
        <li>Meu Perfil</li>
        <li>Meus Pedidos</li>
        <li>Minhas Informações</li>
        <li>Metodos de Pagamento</li>
    </ul>
</aside>
    <section
    className="lista-pedidos">
        <h2>Meus Pedidos</h2>

        <div className="pedido">
            <img src={tenis} alt="Tênis" />
            <p>pedido numero 12345</p>
            <h3>Tênis</h3>
            <p className="status-transito">Status: Produto em trânsito</p>
            
            
        </div>
        <div className="pedido">
            <img src={tenis} alt="Tênis" />
            <p>Pedido Número 12346</p>
            <h3>Tênis Esportivo</h3>
            <p className="status-finalizado">Status: Finalizado</p>
            
        </div>
        
        <div className="pedido">
            <img src={tenis} alt="Tênis" />
            <p>Pedido número 12347</p>
        <h3>Tênis Casual</h3>
        <p className="status-cancelado">Status: Cancelado</p>
        
        </div>

        <div className="pedido">
            <img src={tenis} alt="Tênis" />
    <p>Pedido número 12348</p>
    <h3>Tênis Esportivo</h3>
<p className="status-finalizado">Status: Finalizado</p>
    
</div>

<div className ="pedido">
    <img src={tenis} alt="Tênis" />
    <p>Pedido número 12349</p>
    <h3>Tênis Casual</h3>
    <p className="status-finalizado">Status: Finalizado</p>

</div>
        </section>
        </div>
        </div>
 </div>
 
    )
}
export default MeusPedidos;