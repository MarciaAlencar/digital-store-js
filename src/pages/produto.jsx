function Produto({ produto }) {
  console.log(produto);

  return (
    <section className="produto">
      <div className="produto-detalhes">

        <div className="produto-imagens">
            <div className="produto-imagens">
  <img src={produto.imagem} alt={produto.nome} />

  <div className="produto-miniaturas">
    <img src={produto.imagem} alt="Miniatura 1" />
    <img src={produto.imagem} alt="Miniatura 2" />
    <img src={produto.imagem} alt="Miniatura 3" />
    <img src={produto.imagem} alt="Miniatura 4" />
  </div>
</div>
          
        </div>

        <div className="produto-informacoes">
         <h1>{produto.nome}</h1>

<p>{produto.marca}</p>

<div className="produto-avaliacao">
  ★★★★★
  <span className="nota">4.7</span>
  <span>(80 avaliações)</span>
</div>

<h2>R$ 299,90</h2>
<p className="produto-descricao">
  Lorem ipsum dolor sit amet consectetur.
</p>

<h3>Selecione o tamanho</h3>

<div className="produto-tamanhos">
  {[39, 40, 41, 42, 43].map((tamanho) => (
    <button
      key={tamanho}
      className={tamanho === 41 ? "tamanho-selecionado" : ""}
    >
      {tamanho}
    </button>
  ))}
</div>

<h3>Selecione a cor</h3>

<div className="produto-cores">
  <button className="cor-preta"></button>
  <button className="cor-branca"></button>
  <button className="cor-cinza"></button>
  <button className="cor-azul"></button>
</div>

<button className="botao-comprar">
  Comprar
</button>
        </div>

     </div>

<div className="produtos-relacionados">

  <div className="relacionados-titulo">
    <h2>Produtos relacionados</h2>
    <span>Ver todos →</span>
  </div>

  <div className="produtos-relacionados-lista">
    {[1, 2, 3, 4].map((item) => (
      <div className="produto-relacionado" key={item}>
        <img src={produto.imagem} alt="Tênis relacionado" />
        <h3>K-Swiss D8 Masculino</h3>

<div className="precos-relacionados">
  <span className="preco-antigo">$200</span>
  <strong>$100</strong>
</div>
      </div>
    ))}
  </div>

</div>

</section>
  );
}

export default Produto;




