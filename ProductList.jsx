import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const categoriesData = [
  {
    category: 'Plantas Purificadoras de Aire',
    plants: [
      {
        name: 'Lengua de Suegra',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80',
        description: 'Resistente y de bajo mantenimiento, ideal para interiores.',
        cost: '$15',
      },
      {
        name: 'Espatifilo (Cuna de Moisés)',
        image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas verdes brillantes y flores blancas elegantes.',
        cost: '$20',
      },
      {
        name: 'Poto (Potus)',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
        description: 'Planta colgante adaptable a luz indirecta o semisombra.',
        cost: '$12',
      },
      {
        name: 'Helecho de Boston',
        image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80',
        description: 'Follaje frondoso que aporta frescura natural.',
        cost: '$18',
      },
      {
        name: 'Cinta (Malamadre)',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas arqueadas bicolores muy fáciles de cultivar.',
        cost: '$11',
      },
      {
        name: 'Palma Areca',
        image: 'https://images.unsplash.com/photo-1509423350716-9f20460e64f4?auto=format&fit=crop&w=600&q=80',
        description: 'Aporta un estilo tropical suave en salas y recibidores.',
        cost: '$28',
      },
    ],
  },
  {
    category: 'Plantas de Follaje Decorativo',
    plants: [
      {
        name: 'Monstera Deliciosa',
        image: 'https://images.unsplash.com/photo-1614594895304-fe7116ac3b22?auto=format&fit=crop&w=600&q=80',
        description: 'Icónicas hojas fenestradas que destacan en cualquier espacio.',
        cost: '$25',
      },
      {
        name: 'Ficus Lyrata',
        image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas grandes en forma de violín con porte escultural.',
        cost: '$35',
      },
      {
        name: 'Calathea Orbifolia',
        image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas redondas con rayas plateadas y envés morado.',
        cost: '$22',
      },
      {
        name: 'Filodendro Corazón',
        image: 'https://images.unsplash.com/photo-1597055181300-e3633a257519?auto=format&fit=crop&w=600&q=80',
        description: 'Hojas acorazonadas de crecimiento rápido y elegante.',
        cost: '$16',
      },
      {
        name: 'Aglaonema Roja',
        image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=600&q=80',
        description: 'Tonos verdes y rosados que iluminan rincones interiores.',
        cost: '$24',
      },
      {
        name: 'Maranta Tricolor',
        image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
        description: 'Conocida como planta de oración por el movimiento de sus hojas.',
        cost: '$19',
      },
    ],
  },
  {
    category: 'Suculentas y Bajo Riego',
    plants: [
      {
        name: 'Aloe Vera',
        image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80',
        description: 'Suculenta clásica de hojas carnosas con gel natural.',
        cost: '$14',
      },
      {
        name: 'Echeveria Elegans',
        image: 'https://images.unsplash.com/photo-1509587584826-7933a7882e81?auto=format&fit=crop&w=600&q=80',
        description: 'Roseta compacta ideal para ventanas luminosas.',
        cost: '$9',
      },
      {
        name: 'Haworthia Zebra',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b35cc3?auto=format&fit=crop&w=600&q=80',
        description: 'Pequeña suculenta con franjas blancas y gran resistencia.',
        cost: '$10',
      },
      {
        name: 'Árbol de Jade',
        image: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=600&q=80',
        description: 'Tallos leñosos y hojas firmes de larga duración.',
        cost: '$17',
      },
      {
        name: 'Cola de Burro',
        image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80',
        description: 'Tallos colgantes cubiertos de hojas redondeadas.',
        cost: '$15',
      },
      {
        name: 'Lithops (Piedras Vivas)',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
        description: 'Curiosa suculenta compacta perfecta para coleccionistas.',
        cost: '$13',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isPlantInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand" onClick={onHomeClick}>
          Paradise Nursery
        </div>
        <div className="nav-links">
          <button className="nav-link-btn" onClick={onHomeClick}>
            Inicio
          </button>
          <button className="nav-link-btn" onClick={() => setShowCart(false)}>
            Plantas
          </button>
          <button className="cart-btn" onClick={() => setShowCart(true)}>
            Carrito ({totalQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <main className="products-page">
          {categoriesData.map((group) => (
            <section key={group.category} className="category-section">
              <h2 className="category-title">{group.category}</h2>
              <div className="plants-grid">
                {group.plants.map((plant) => {
                  const added = isPlantInCart(plant.name);
                  return (
                    <div key={plant.name} className="plant-card">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="plant-image"
                      />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p className="plant-price">{plant.cost}</p>
                      <button
                        className="add-to-cart-btn"
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Agregado al Carrito' : 'Agregar al Carrito'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
