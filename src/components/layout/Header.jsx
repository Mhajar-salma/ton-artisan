import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

function Header() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedValue = query.trim();

    if (!trimmedValue) {
      return;
    }

    navigate(`/recherche?q=${encodeURIComponent(trimmedValue)}`);
    setQuery('');
  }

  return (
    <header className="site-header border-bottom">
      <div className="container py-3">
        <div className="d-flex flex-column gap-3">
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
            <Link to="/" className="site-logo text-decoration-none">
              <span className="site-logo__title">Trouve ton artisan</span>
            </Link>

            <form className="search-form" role="search" onSubmit={handleSubmit}>
              <label className="visually-hidden" htmlFor="site-search">
                Rechercher un artisan
              </label>
              <div className="input-group">
                <input
                  id="site-search"
                  type="search"
                  className="form-control"
                  placeholder="Rechercher par nom, spécialité ou ville"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button className="btn btn-primary" type="submit">
                  Rechercher
                </button>
              </div>
            </form>
          </div>

          <nav aria-label="Navigation principale">
            <ul className="nav flex-column flex-md-row gap-2 gap-md-3">
              <li className="nav-item">
                <NavLink className="nav-link px-0" to="/artisans/batiment">
                  Bâtiment
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-0" to="/artisans/services">
                  Services
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-0" to="/artisans/fabrication">
                  Fabrication
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-0" to="/artisans/alimentation">
                  Alimentation
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;