function LoginTip({ carteirinha, senha }) {
  return (
    <p className="login-hint">
      Carteirinha: <strong>{carteirinha}</strong> | Senha:
      <strong>{senha}</strong>
    </p>
  );
}

export default LoginTip;
