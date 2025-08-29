function CardPizza(props) {
  const { name, price, ingredients, img } = props;

  return (
    <div className="card">
      <img src={img} alt={`Pizza ${name}`} />
      <h3>{name}</h3>
      <ul>
        {ingredients.map((ingredient, index) => (
          <li key={index}>🍕 {ingredient}</li>
        ))}
      </ul>
      <div>
        <p>${price.toLocaleString('es-CL')}</p>
        <button>Ver Más 👀</button>
        <button>Añadir 🛒</button>
      </div>
    </div>
  );
}

export default CardPizza;