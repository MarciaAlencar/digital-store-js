function Categorias() {
  const categorias = [
    { nome: "Tênis", descricao: "Encontre seu próximo tênis favorito." },
    { nome: "Roupas", descricao: "Estilo e conforto para o seu dia." },
    { nome: "Acessórios", descricao: "Complete seu visual." },
    { nome: "Esportes", descricao: "Tudo para acompanhar seu esporte." }
  ];

  return (
    <section className="categorias">
      <h2>Explore nossas categorias</h2>
      <p>Encontre os produtos que combinam com você.</p>

      <div className="categorias-lista">
        {categorias.map((categoria) => (
          <div className="categoria-card" key={categoria.nome}>
            <h3>{categoria.nome}</h3>
            <p>{categoria.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categorias;