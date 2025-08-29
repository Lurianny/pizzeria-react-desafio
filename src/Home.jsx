import Header from './Header.jsx';
import CardPizza from './CardPizza.jsx';

// Importamos las imágenes locales
import imgNapolitana from './assets/napolitana.jpg';
import imgEspanola from './assets/espanola.jpg';
import imgPepperoni from './assets/pepperoni.jpg';

function Home() {
  return (
    <main>
      <Header />
      <div className="cards-container">
        <CardPizza
          name="Napolitana"
          price={5950}
          ingredients={['mozzarella', 'tomates', 'jamón', 'orégano']}
          img={imgNapolitana} 
        />
        <CardPizza
          name="Española"
          price={6950}
          ingredients={['mozzarella', 'gorgonzola', 'parmesano', 'provolone']}
          img={imgEspanola}
        />
        <CardPizza
          name="Pepperoni"
          price={6950}
          ingredients={['mozzarella', 'pepperoni', 'orégano']}
          img={imgPepperoni}
        />
      </div>
    </main>
  );
}

export default Home;