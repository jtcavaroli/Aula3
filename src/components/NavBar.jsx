import { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { usePaciente } from "../hooks/usePaciente";

import "./style.css";

const NAV_LINKS = [
  { to: "/", label: "Início", end: true },
  { to: "/consultas", label: "Consultas" },
  { to: "/exames", label: "Exames" },
  {
    to: "/agendamento",
    label: "Agendamento",
    disabled: true,
    tooltip: "Em breve",
  },
];

const navLinkClass = ({ isActive }) =>
  isActive ? "nav-link nav-link--active" : "nav-link";

function Navbar() {
  const { dados = {}, logout } = usePaciente();
  const notificacoes = dados?.notificacoes ?? [];

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const naoLidas = notificacoes.filter((n) => n.lida);

  const temNotificacao = naoLidas.length > 0;

  const notificacoesOrdenadas = [...notificacoes].sort(
    (a, b) => new Date(b.data) - new Date(a.data),
  );

  // fechar ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-brand-icon">🩺</span>
        <span className="navbar-brand-name">Portal do Paciente</span>
      </div>

      <nav className="navbar-nav">
        {NAV_LINKS.map(({ to, label, end, disabled, tooltip }) =>
          disabled ? (
            <span
              key={to}
              className="nav-link nav-link--disabled nav-link--tooltip"
              data-tooltip={tooltip}
            >
              {label}
            </span>
          ) : (
            <NavLink key={to} to={to} end={end} className={navLinkClass}>
              {label}
            </NavLink>
          ),
        )}
      </nav>

      <div className="navbar-actions">
        <div className="navbar-notification" ref={dropdownRef}>
          <button
            className={`navbar-bell ${temNotificacao ? "navbar-bell-alert" : ""}`}
            onClick={() => setOpen(!open)}
            title="Notificações"
          >
            {temNotificacao ? "🔔❗" : "🔔"}
            {temNotificacao && (
              <span className="navbar-count">{naoLidas.length}</span>
            )}
          </button>

          {open && (
            <div
              className={`notification-dropdown ${
                open ? "notification-dropdown--open" : ""
              }`}
            >
              {notificacoesOrdenadas.length === 0 ? (
                <p className="notification-empty">Nenhuma notificação</p>
              ) : (
                notificacoesOrdenadas.map((n) => (
                  <div
                    key={n.id}
                    className={`notification-item ${
                      !n.lida ? "notification-unread" : ""
                    }`}
                  >
                    <strong>{n.titulo}</strong>
                    <p>{n.mensagem}</p>
                    <small>{new Date(n.data).toLocaleString("pt-BR")}</small>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <span className="navbar-user">{dados?.paciente?.nome}</span>

        <button className="navbar-logout" onClick={logout}>
          Sair
        </button>
      </div>
    </header>
  );
}

export default Navbar;
