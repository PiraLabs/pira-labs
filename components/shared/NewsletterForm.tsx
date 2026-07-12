"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checked || !email) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName, lastName }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Algo deu errado. Tente novamente.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Erro de conexão. Tente novamente.");
    }
  }

  if (status === "success") {
    return (
      <div className="max-w-xl">
        <p
          className="font-body"
          style={{ color: "var(--color-ink)", fontSize: "18px", lineHeight: "1.6" }}
        >
          Falta um passo. Enviamos um e-mail de confirmação. Clique no link para
          concluir sua inscrição.
        </p>
      </div>
    );
  }

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    letterSpacing: "0.14em",
    color: "var(--color-taupe)",
    marginBottom: "0.5rem",
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "var(--color-white)",
    border: "1px solid var(--color-ink)",
    borderRadius: "0",
    color: "var(--color-ink)",
    fontSize: "16px",
    padding: "0.75rem 1rem",
    outline: "none",
  };

  return (
    <div className="max-w-xl">
      <form onSubmit={handleSubmit} noValidate>
        {/* Campos de nome e sobrenome */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3" style={{ marginBottom: "0.75rem" }}>
          <div>
            <label
              htmlFor="newsletter-firstname"
              className="font-body font-semibold uppercase"
              style={labelStyle}
            >
              Nome
            </label>
            <input
              id="newsletter-firstname"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Seu nome"
              style={inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="newsletter-lastname"
              className="font-body font-semibold uppercase"
              style={labelStyle}
            >
              Sobrenome
            </label>
            <input
              id="newsletter-lastname"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Seu sobrenome"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Campo de email */}
        <div style={{ marginBottom: "0.75rem" }}>
          <label
            htmlFor="newsletter-email"
            className="font-body font-semibold uppercase"
            style={labelStyle}
          >
            E-mail
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
            style={inputStyle}
          />
        </div>

        {/* Checkbox de consentimento LGPD */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "0.75rem",
            marginTop: "1rem",
            marginBottom: "1.25rem",
          }}
        >
          <input
            type="checkbox"
            id="newsletter-consent"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            required
            style={{
              marginTop: "3px",
              accentColor: "var(--color-ember)",
              width: "16px",
              height: "16px",
              flexShrink: 0,
            }}
          />
          <label
            htmlFor="newsletter-consent"
            className="font-body"
            style={{
              fontSize: "14px",
              color: "var(--color-ink)",
              lineHeight: "1.55",
              cursor: "pointer",
            }}
          >
            Autorizo a Pira Labs Consulting a me enviar a newsletter uma vez por
            mês por e-mail, conforme a{" "}
            <a
              href="/politica-privacidade"
              style={{ color: "var(--color-teal-mid)", textDecoration: "underline" }}
            >
              Política de Privacidade
            </a>
            .
          </label>
        </div>

        {/* Mensagem de erro */}
        {status === "error" && (
          <p
            className="font-body"
            style={{
              fontSize: "14px",
              color: "var(--color-ember-deep)",
              marginBottom: "1rem",
            }}
          >
            {errorMsg}
          </p>
        )}

        {/* Botão primário v2 */}
        <button
          type="submit"
          disabled={!checked || !email || status === "loading"}
          className="font-body font-semibold uppercase"
          style={{
            fontSize: "15px",
            letterSpacing: "0.14em",
            padding: "0.75rem 1.5rem",
            backgroundColor: checked && email ? "var(--color-ember)" : "var(--color-taupe)",
            color: "var(--color-white)",
            border: "none",
            borderRadius: "0",
            minHeight: "44px",
            cursor: checked && email ? "pointer" : "not-allowed",
            transition: "background-color 0.2s",
          }}
        >
          {status === "loading" ? "ENVIANDO..." : "QUERO RECEBER"}
        </button>
      </form>
    </div>
  );
}
