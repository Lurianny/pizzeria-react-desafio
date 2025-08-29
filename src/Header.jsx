import headerImage from './assets/Header.jpg'; // Importamos la imagen

function Header() {
  // Creamos un objeto de estilo para el fondo
  const headerStyle = {
    backgroundImage: `url(${headerImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
    textAlign: 'center',
    padding: '5rem 0'
  };

  return (
    <header style={headerStyle}>
      <h1>¡Pizzería Mamma Mía!</h1>
      <p>¡Tenemos las mejores pizzas que podrás encontrar!</p>
    </header>
  );
}

export default Header;