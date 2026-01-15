import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const checkoutUrl = "https://pay.guia-beleza-express.com";
  const heroHighlights = [
    { icon: "⚡", text: "Acesso imediato" },
    { icon: "⏱️", text: "Método rápido" },
    { icon: "🌿", text: "Beleza natural" },
  ];

  const painPoints = [
    "horas na frente do espelho",
    "maquiagem cara",
    "técnicas complicadas",
  ];

  const audience = [
    "Têm pouco tempo",
    "Querem uma make leve e natural",
    "Se sentem inseguras com maquiagem",
    "Já gastaram dinheiro com produtos que não funcionam",
  ];

  const receives = [
    {
      title: "Portal Interativo Guia da Beleza Express",
      caption:
        "Vídeos curtos e objetivos, passo a passo simples, acesso pelo celular ou computador.",
    },
    {
      title: "Conteúdo prático para o dia a dia",
      caption: "Assista quando e onde quiser, sem enrolação.",
    },
    {
      title: "Acesso vitalício",
      caption: "Pague uma vez e revisite sempre que quiser.",
    },
  ];

  const benefits = [
    { icon: "💖", text: "Se sentir bonita sem exagero" },
    { icon: "⏱️", text: "Economizar tempo todos os dias" },
    { icon: "💸", text: "Parar de gastar dinheiro à toa" },
    { icon: "🪞", text: "Olhar no espelho e gostar do que vê" },
    { icon: "✨", text: "Make leve que combina com qualquer lugar" },
  ];

  const bonuses = [
    {
      badge: "Bônus 1",
      title: "Ouro de Farmácia (PDF)",
      caption:
        "Lista de produtos baratinhos (até R$30) que substituem marcas caras.",
    },
    {
      badge: "Bônus 2",
      title: "Skincare de 2 Minutos",
      caption:
        "Checklist simples pra preparar a pele e evitar make craquelada.",
    },
    {
      badge: "Bônus 3",
      title: "Acesso vitalício",
      caption: "Você paga uma vez e pode voltar sempre que quiser.",
    },
  ];

  const preview = [
    "Como fazer uma pele bonita em 5 minutos",
    "O truque do olhar marcante sem usar 10 pincéis",
    "Make rápida para trabalho, sair ou dia a dia",
    "O que levar na bolsa pra retocar em segundos",
  ];

  const faqs = [
    {
      question: "Preciso saber me maquiar?",
      answer:
        "Não. O guia é para iniciantes e mulheres comuns, sem experiência.",
    },
    {
      question: "Funciona pra quem tem pouco tempo?",
      answer: "Sim. O método foi feito para quem tem 10 minutos ou menos.",
    },
    {
      question: "Preciso comprar maquiagem cara?",
      answer:
        "Não. Inclusive indicamos produtos baratos e fáceis de encontrar.",
    },
    {
      question: "Como vou acessar o conteúdo?",
      answer: "Após o pagamento, você recebe o acesso por e-mail.",
    },
    {
      question: "O acesso expira?",
      answer: "Não. O acesso é vitalício.",
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.wrapper}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.tagline}>🌸 Guia da Beleza Express</span>
            <h1 className={styles.heroTitle}>
              Make perfeita em 10 minutos — sem produtos caros.
            </h1>
            <p className={styles.heroDescription}>
              Um passo a passo simples pra você se sentir arrumada, confiante e
              bonita no dia a dia — mesmo sem tempo.
            </p>
            <div className={styles.heroHighlights}>
              {heroHighlights.map(({ icon, text }) => (
                <span key={text} className={styles.heroHighlight}>
                  <span aria-hidden="true">{icon}</span>
                  {text}
                </span>
              ))}
            </div>
            <div className={styles.ctaGroup}>
              <Link href="#oferta" className={styles.primaryCta}>
                🔘 Quero meu acesso agora
              </Link>
              <span className={styles.secondaryCta}>
                Acesso imediato • Método rápido • Beleza natural
              </span>
            </div>
            <p className={styles.heroFootnote}>
              Você só precisa de um método simples, feito pra rotina real.
            </p>
          </div>
        </section>

        <section className={styles.section} id="para-quem">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Para quem é esse guia?</h2>
            <p className={styles.sectionSubtitle}>
              Você não precisa de técnicas complicadas. Basta seguir um método
              leve, rápido e pensado pra vida real.
            </p>
          </div>

          <ul className={styles.pillList}>
            {painPoints.map((item) => (
              <li key={item}>
                <span aria-hidden="true">❌</span>
                Você não precisa de {item}
              </li>
            ))}
          </ul>

          <div className={styles.audienceWrapper}>
            <p className={styles.sectionSubtitle}>
              O Guia da Beleza Express foi criado para mulheres que:
            </p>
            <ul className={styles.audienceList}>
              {audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.sectionSubtitle}>
              ✨ Em 10 minutos, você sai pronta pra qualquer situação.
            </p>
          </div>
        </section>

        <section className={styles.section} id="conteudo">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>O que você recebe</h2>
            <p className={styles.sectionSubtitle}>
              Conteúdo feito para acompanhar você no dia a dia, do zero à make
              final.
            </p>
          </div>
          <ul className={styles.receiveList}>
            {receives.map(({ title, caption }) => (
              <li key={title}>
                <strong>{title}</strong>
                <span className={styles.listCaption}>{caption}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="beneficios">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Benefícios reais</h2>
            <p className={styles.sectionSubtitle}>
              O que muda na sua rotina quando você tem um método prático.
            </p>
          </div>
          <ul className={styles.benefitsGrid}>
            {benefits.map(({ icon, text }) => (
              <li key={text}>
                <span aria-hidden="true">{icon}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="bonus">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Bônus exclusivos</h2>
            <p className={styles.sectionSubtitle}>
              Garantindo agora, você recebe presentes que aceleram seus
              resultados.
            </p>
          </div>
          <ul className={styles.bonusGrid}>
            {bonuses.map(({ badge, title, caption }) => (
              <li key={title}>
                <span className={styles.bonusBadge}>
                  🎁 {badge}
                </span>
                <strong>{title}</strong>
                <span className={styles.listCaption}>{caption}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="previa">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Prévia do conteúdo</h2>
            <p className={styles.sectionSubtitle}>
              Tudo direto ao ponto, pra você aplicar mesmo na correria.
            </p>
          </div>
          <ul className={styles.previewList}>
            {preview.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className={styles.offerCard} id="oferta">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Card de oferta</h2>
            <p className={styles.sectionSubtitle}>
              Um curso presencial de automaquiagem pode custar R$ 200 a R$ 300 —
              e você ainda precisa lembrar de tudo depois.
            </p>
          </div>
          <div className={styles.pricing}>
            <span className={styles.price}>R$ 47,00</span>
            <span className={styles.priceNote}>ou até 5x no cartão</span>
          </div>
          <p className={styles.sectionSubtitle}>
            🔐 Pagamento 100% seguro • 📩 Acesso enviado por e-mail
            imediatamente
          </p>
          <a href={checkoutUrl} className={styles.primaryCta} target="_blank" rel="noopener noreferrer">
            🔘 Quero meu acesso agora
          </a>
        </section>

        <section className={styles.section} id="garantia">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Garantia — risco zero</h2>
            <p className={styles.sectionSubtitle}>
              Você tem 7 dias para experimentar sem medo.
            </p>
          </div>
          <div className={styles.guarantee}>
            <p>
              Se por qualquer motivo achar que não é pra você, é só pedir o
              reembolso dentro desse prazo. Sem perguntas. Sem complicação.
            </p>
          </div>
        </section>

        <section className={styles.section} id="faq">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Perguntas frequentes</h2>
            <p className={styles.sectionSubtitle}>
              Tire suas dúvidas antes de garantir o acesso.
            </p>
          </div>
          <ul className={styles.faqList}>
            {faqs.map(({ question, answer }) => (
              <li key={question} className={styles.faqItem}>
                <p className={styles.faqQuestion}>{question}</p>
                <p className={styles.faqAnswer}>{answer}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.closing}>
          <h2 className={styles.sectionTitle}>Seu momento de brilhar</h2>
          <p>
            Posso estar errada, mas quase toda mulher já saiu de casa achando
            que a maquiagem não ficou boa. Eu achava que precisava de mais tempo
            e produto caro. Era só falta de um passo a passo simples. Hoje faço
            uma make rápida, leve e bonita — só pra me sentir arrumada no dia a
            dia. Se isso faz sentido pra você, o guia também vai fazer{" "}
            <span className={styles.accentText}>💖</span>
          </p>
          <a href={checkoutUrl} className={styles.primaryCta} target="_blank" rel="noopener noreferrer">
            🔘 Quero meu acesso por R$ 47
          </a>
        </section>
      </div>
    </div>
  );
}
