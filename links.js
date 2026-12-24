/* =====================================================================
   LINKS DE COMPRA DA LOJA UNIDOS EM CRISTO
   ---------------------------------------------------------------------
   Cole aqui o link de checkout de cada produto (copie na Kiwify:
   Produtos > o produto > Links > "Link do checkout").
   Enquanto o valor for "#", o botão aparece como "Em breve".
   Exemplo:  devocional: "https://pay.kiwify.com.br/AbCdEf1",
   ===================================================================== */
window.CHECKOUT = {
  devocional: "https://pay.kiwify.com.br/1K9zrHl",  // 30 Dias com Deus
  diario:     "https://pay.kiwify.com.br/qLI7vAn",  // Meu Diário de Oração
  papeis:     "https://pay.kiwify.com.br/GgflHBo",  // Versículos na Tela (papéis de parede)
  plano:      "https://pay.kiwify.com.br/9BuDtF2",  // Bíblia em 1 Ano + Evangelhos em 90 Dias
  ebook:      "https://pay.kiwify.com.br/1tdF7u2",  // Paz no Meio da Tempestade
  kit:        "https://pay.kiwify.com.br/dFqclYu",  // Kit Completo (os 5 produtos)

  // ASSINATURAS: cada uma tem dois links, um do plano mensal e um do anual
  mes_mensal:     "#",  // Devocional do Mês, R$ 14,90 por mês
  mes_anual:      "#",  // Devocional do Mês, R$ 119,00 por ano
  telames_mensal: "#",  // Versículo na Tela do Mês, R$ 6,90 por mês
  telames_anual:  "#",  // Versículo na Tela do Mês, R$ 59,00 por ano
  familia_mensal: "#",  // Devocional em Família, R$ 9,90 por mês
  familia_anual:  "#"   // Devocional em Família, R$ 79,00 por ano
};

/* Dia em que sai a 1ª edição das assinaturas (ano, mês - 1, dia).
   Antes dele, as páginas avisam que a 1ª edição ainda vai ser liberada. */
window.ESTREIA = new Date(2027, 0, 1);

/* ---------------------------------------------------------------------
   SEMANA DE LANÇAMENTO (opcional)
   Mude para true SÓ durante os 7 dias de lançamento e SÓ depois de
   colocar o preço de lançamento também na Kiwify (R$ 14,90 nos
   individuais e R$ 9,90 nos papéis de parede). Passados os 7 dias,
   volte para false e volte o preço na Kiwify.
   --------------------------------------------------------------------- */
window.LANCAMENTO = false;

/* ===== Não precisa mexer daqui para baixo ===== */
(function () {
  function aplicar() {
    var lanc = window.LANCAMENTO === true;
    document.querySelectorAll("[data-checkout]").forEach(function (a) {
      var url = (window.CHECKOUT || {})[a.getAttribute("data-checkout")] || "#";
      var rotulo = a.querySelector(".rotulo") || a;
      if (url === "#" || url === "") {
        a.removeAttribute("href");
        a.setAttribute("aria-disabled", "true");
        a.classList.add("em-breve");
        rotulo.textContent = "Em breve";
      } else {
        a.setAttribute("href", url);
        a.removeAttribute("aria-disabled");
        a.classList.remove("em-breve");
      }
    });
    document.querySelectorAll("[data-lancamento]").forEach(function (el) {
      el.hidden = !lanc;
    });
    document.querySelectorAll("[data-estreia]").forEach(function (el) {
      el.hidden = new Date() >= window.ESTREIA;
    });
    document.querySelectorAll("[data-normal]").forEach(function (el) {
      el.hidden = lanc;
    });
    if (lanc) {
      document.querySelectorAll("[data-preco-lanc]").forEach(function (el) {
        el.textContent = el.getAttribute("data-preco-lanc");
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", aplicar);
  } else {
    aplicar();
  }
})();
