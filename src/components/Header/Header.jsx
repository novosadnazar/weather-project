import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import { notify } from "../../store/notesSlice";
import style from "./Header.module.css";
import headerLogo from "../../assets/img/header-logo.png";
import headerUser from "../../assets/img/header-user.png";

const Header = ({ onToggle }) => {
  const dispatch = useDispatch();
  const username = useSelector((s) => s.auth.user?.username);
  const favCount = useSelector((s) => s.cities.favorites.length);
  const handleLogout = () => {
    dispatch(logout());
    dispatch(notify("Ви вийшли з акаунта."));
  };
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={style.header}>
      <div className={`container ${style.headerContainer}`}>
        <Link to="/" className={style.headerLink}>
          <img src={headerLogo} alt="logo" className={style.headerLogo} />
        </Link>

        <nav
          className={`${style.headerNav} ${isMenuOpen ? style.navOpen : ""}`}
        >
          <ul className={style.navList}>
            <li className={style.navItem}>
              <Link to="/" className={style.navLink} onClick={handleLinkClick}>
                Home
              </Link>
            </li>
            <li className={style.navItem}>
              <Link
                to="/contacts"
                className={style.navLink}
                onClick={handleLinkClick}
              >
                Contacts
              </Link>
            </li>
            <li className={style.navItem}>
              <Link
                to="/favorites"
                className={style.navLink}
                onClick={handleLinkClick}
              >
                Favorites ({favCount})
              </Link>
            </li>

            <li className={style.mobileOnlyItem}>
              {username ? (
                <div className={style.heroMobileGreeting}>
                  Hello, <span className={style.heroUserName}>{username}!</span>{" "}
                  <button
                    type="button"
                    className={style.headerBtn}
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className={style.headerBtn}
                  onClick={() => {
                    onToggle();
                    handleLinkClick();
                  }}
                >
                  Log In
                </button>
              )}
            </li>
            <li className={style.mobileOnlyItem}>
              <div className={style.mobileUserWrapper}>
                <img src={headerUser} alt="user-logo" />
                <span className={style.mobileUserText}>Profile</span>
              </div>
            </li>
          </ul>
        </nav>

        <ul className={style.headerList}>
          <li className={`${style.headerItem} ${style.desktopOnly}`}>
            {username ? (
              <div className={style.desktopGreeting}>
                Hello, <span className={style.userName}>{username}!</span>{" "}
                <button
                  type="button"
                  className={style.headerBtn}
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={style.headerBtn}
                onClick={onToggle}
              >
                Log In
              </button>
            )}
          </li>

          <li className={`${style.headerItem} ${style.desktopOnly}`}>
            <img src={headerUser} alt="user-logo" />
          </li>

          <li className={style.burgerItem}>
            <button
              type="button"
              className={`${style.burgerBtn} ${
                isMenuOpen ? style.burgerActive : ""
              }`}
              onClick={toggleMobileMenu}
            >
              <span></span>
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
