function LoginHeader({ title, brand, icon }) {
  return (
    <header className="login-header">
      <span className="login-header__icon">{icon}</span>
      <h1>{title}</h1>
      <h3>{brand}</h3>
    </header>
  );
}

export default LoginHeader;
