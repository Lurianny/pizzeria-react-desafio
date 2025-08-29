function Navbar() {
  // Variables de simulación que nos pide el requerimiento
  const total = 25000;
  const token = true; // ¡Prueba cambiar esto a "true" después!

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <p>🍕 Pizzería Mamma Mía!</p>
      </div>
      <div className="navbar-menu">
        <button>🏠 Home</button>

        {/* --- Renderizado Condicional con Operador Ternario --- */}
        {token ? (
          // Si "token" es TRUE, muestra esto:
          <>
            <button>🔒 Profile</button>
            <button>🔒 Logout</button>
          </>
        ) : (
          // Si "token" es FALSE, muestra esto:
          <>
            <button>🔒 Login</button>
            <button>🔒 Register</button>
          </>
        )}
        {/* ---------------------------------------------------- */}

        <button>
          🛒 Total: ${total.toLocaleString('es-CL')}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;