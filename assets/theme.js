/*
 * Surge.uno storefront enhancements:
 * - Navbar scroll glass state
 * - Dismissible announcement bar
 * - Copyable promo code buttons
 * - Instant product search (works alongside Novinzo's category filter)
 * - Live variant price sync on product page
 * - Dark / Light mode toggle (saved in localStorage)
 * - 5-language flag selector (EN, ES, RU, FR, PT) with browser auto-detection
 */
(function () {
  var SUPPORTED_LANGS = ["en", "es", "ru", "fr", "pt"];
  var I18N = {
    en: {
      code: "EN",
      nav_home: "Home",
      nav_products: "Products",
      nav_status: "Status",
      status_eyebrow: "Live Monitoring",
      status_heading: "Product Status",
      status_all_online: "All Online",
      status_online: "Online",
      status_updating: "Updating",
      status_offline: "Offline",
      status_loading: "Loading live status...",
      status_updated: "Updated",
      status_error: "Could not load status.",
      status_discord_link: "Live updates on Discord →",
      nav_how: "How it works",
      nav_faq: "FAQ",
      nav_orders: "My Orders",
      shop_now: "Shop now",
      copy: "Copy",
      copied: "Copied!",
      announcement_text: "INSTANT DELIVERY · Automated digital products 24/7",
      hero_badge: "ONLINE · INSTANT DELIVERY",
      hero_heading: "Level up with surge.uno. Keys in seconds.",
      hero_text: "Premium digital products with instant automated delivery, encrypted checkout, and 24/7 support.",
      browse_products: "Browse Products",
      join_discord: "Join Discord",
      email_support: "Email Support",
      stat_customers: "Customers",
      stat_instant: "Instant",
      stat_delivery: "Key Delivery",
      stat_store: "Automated Store",
      stat_secure: "Secure",
      stat_checkout: "Direct Checkout",
      marquee_delivery: "Instant delivery",
      marquee_checkout: "Secure encrypted checkout",
      marquee_portal: "Automated order portal",
      marquee_247: "24/7 availability",
      marquee_payments: "Cards, PayPal & Crypto",
      marquee_updates: "Regular software updates",
      catalog_heading: "Products",
      search_placeholder: "Search products...",
      category_label: "Category:",
      empty_products: "No products found matching your filter.",
      starting_from: "Starting from",
      selected_plan: "Selected plan",
      buy_now: "Buy Now",
      add_to_cart: "Add to Cart",
      select_plan: "Select Plan / Variant",
      description_heading: "Description",
      quantity_label: "Quantity",
      how_eyebrow: "Fast & Automated",
      how_heading: "How it works",
      step1_title: "Pick your product",
      step1_desc: "Browse our products and select the plan or duration that fits your setup.",
      step2_title: "Checkout securely",
      step2_desc: "Pay directly with encrypted card, PayPal, or crypto checkout options in seconds.",
      step3_title: "Get instant access",
      step3_desc: "Your license key is delivered automatically to your order page and email immediately after payment.",
      faq_eyebrow: "Support",
      faq_heading: "Frequently asked questions",
      faq1_q: "How fast do I receive my license key?",
      faq1_a: "Delivery is fully automated. As soon as your payment clears, your key appears in the My Orders page and is sent to your email.",
      faq2_q: "Where can I view my previous orders?",
      faq2_a: "Click \"My Orders\" in the top navigation bar at any time to sign in and access your license keys, downloads, and active subscriptions.",
      faq3_q: "Which payment methods are supported?",
      faq3_a: "Available payment options—such as debit/credit cards, PayPal, and cryptocurrency—are shown automatically during checkout.",
      faq4_q: "Need help activating your software?",
      footer_tagline: "Automated digital product delivery built for gamers and power users.",
      footer_store: "Store",
      footer_all_products: "All Products",
      footer_account: "Account",
      footer_subscriptions: "Subscriptions",
      footer_support: "Support",
      footer_legal: "Legal",
      footer_terms: "Terms of Service",
      footer_refund: "Refund Policy",
      footer_privacy: "Privacy Policy",
      back_to_store: "Back to store",
    },
    es: {
      code: "ES",
      nav_home: "Inicio",
      nav_products: "Productos",
      nav_status: "Estado",
      status_eyebrow: "En vivo",
      status_heading: "Estado de productos",
      status_all_online: "Todo online",
      status_online: "Online",
      status_updating: "Actualizando",
      status_offline: "Offline",
      status_loading: "Cargando estado...",
      status_updated: "Actualizado",
      status_error: "No se pudo cargar el estado.",
      status_discord_link: "Avisos en vivo en Discord →",
      nav_how: "Cómo funciona",
      nav_faq: "FAQ",
      nav_orders: "Mis pedidos",
      shop_now: "Ver tienda",
      copy: "Copiar",
      copied: "¡Copiado!",
      announcement_text: "ENTREGA INSTANTÁNEA · Productos digitales automatizados 24/7",
      hero_badge: "ONLINE · ENTREGA INSTANTÁNEA",
      hero_heading: "Sube de nivel con surge.uno. Keys en segundos.",
      hero_text: "Productos digitales premium con entrega automática al instante, pago cifrado y soporte 24/7.",
      browse_products: "Ver productos",
      join_discord: "Unirse a Discord",
      email_support: "Soporte por correo",
      stat_customers: "Clientes",
      stat_instant: "Al instante",
      stat_delivery: "Entrega de keys",
      stat_store: "Tienda automática",
      stat_secure: "Seguro",
      stat_checkout: "Pago directo",
      marquee_delivery: "Entrega instantánea",
      marquee_checkout: "Pago cifrado seguro",
      marquee_portal: "Portal automático de pedidos",
      marquee_247: "Disponible 24/7",
      marquee_payments: "Tarjeta, PayPal y Crypto",
      marquee_updates: "Actualizaciones frecuentes",
      catalog_heading: "Productos",
      search_placeholder: "Buscar productos...",
      category_label: "Categoría:",
      empty_products: "No se encontraron productos con ese filtro.",
      starting_from: "Desde",
      selected_plan: "Plan seleccionado",
      buy_now: "Comprar",
      add_to_cart: "Añadir al carrito",
      select_plan: "Elige un plan / variante",
      description_heading: "Descripción",
      quantity_label: "Cantidad",
      how_eyebrow: "Rápido y automático",
      how_heading: "Cómo funciona",
      step1_title: "Elige tu producto",
      step1_desc: "Explora el catálogo y selecciona el plan o duración que necesites.",
      step2_title: "Paga de forma segura",
      step2_desc: "Paga con tarjeta, PayPal o criptomonedas en cuestión de segundos.",
      step3_title: "Acceso inmediato",
      step3_desc: "Tu key se entrega automáticamente en tu cuenta y correo nada más completar el pago.",
      faq_eyebrow: "Soporte",
      faq_heading: "Preguntas frecuentes",
      faq1_q: "¿Qué tan rápido recibo mi licencia?",
      faq1_a: "La entrega es totalmente automática. En cuanto se confirma el pago, tu key aparece en Mis pedidos y llega a tu correo.",
      faq2_q: "¿Dónde puedo ver mis pedidos anteriores?",
      faq2_a: "Pulsa \"Mis pedidos\" en la barra superior en cualquier momento para acceder a tus keys, descargas y suscripciones.",
      faq3_q: "¿Qué métodos de pago aceptan?",
      faq3_a: "Las opciones disponibles —tarjeta, PayPal y criptomonedas— se muestran automáticamente durante el pago.",
      faq4_q: "¿Necesitas ayuda para activar tu software?",
      footer_tagline: "Entrega automatizada de productos digitales para gamers y usuarios exigentes.",
      footer_store: "Tienda",
      footer_all_products: "Todos los productos",
      footer_account: "Cuenta",
      footer_subscriptions: "Suscripciones",
      footer_support: "Soporte",
      footer_legal: "Legal",
      footer_terms: "Términos de servicio",
      footer_refund: "Política de reembolso",
      footer_privacy: "Política de privacidad",
      back_to_store: "Volver a la tienda",
    },
    ru: {
      code: "RU",
      nav_home: "Главная",
      nav_products: "Товары",
      nav_status: "Статус",
      status_eyebrow: "Онлайн-мониторинг",
      status_heading: "Статус товаров",
      status_all_online: "Всё работает",
      status_online: "Онлайн",
      status_updating: "Обновляется",
      status_offline: "Офлайн",
      status_loading: "Загрузка статуса...",
      status_updated: "Обновлено",
      status_error: "Не удалось загрузить статус.",
      status_discord_link: "Статус в Discord →",
      nav_how: "Как это работает",
      nav_faq: "FAQ",
      nav_orders: "Мои заказы",
      shop_now: "В каталог",
      copy: "Копир.",
      copied: "Скопировано!",
      announcement_text: "МГНОВЕННАЯ ДОСТАВКА · Автовыдача цифровых товаров 24/7",
      hero_badge: "ОНЛАЙН · МГНОВЕННАЯ ДОСТАВКА",
      hero_heading: "Выходи на новый уровень с surge.uno. Ключи за секунды.",
      hero_text: "Премиальные цифровые товары с мгновенной автовыдачей, защищённой оплатой и поддержкой 24/7.",
      browse_products: "Смотреть товары",
      join_discord: "Наш Discord",
      email_support: "Поддержка по почте",
      stat_customers: "Клиентов",
      stat_instant: "Мгновенно",
      stat_delivery: "Выдача ключей",
      stat_store: "Автомагазин",
      stat_secure: "Надёжно",
      stat_checkout: "Прямая оплата",
      marquee_delivery: "Мгновенная доставка",
      marquee_checkout: "Защищённая оплата",
      marquee_portal: "Автопортал заказов",
      marquee_247: "Доступность 24/7",
      marquee_payments: "Карты, PayPal и крипто",
      marquee_updates: "Регулярные обновления",
      catalog_heading: "Товары",
      search_placeholder: "Поиск товаров...",
      category_label: "Категория:",
      empty_products: "По вашему фильтру товары не найдены.",
      starting_from: "От",
      selected_plan: "Выбранный тариф",
      buy_now: "Купить",
      add_to_cart: "В корзину",
      select_plan: "Выберите тариф / вариант",
      description_heading: "Описание",
      quantity_label: "Количество",
      how_eyebrow: "Быстро и автоматически",
      how_heading: "Как это работает",
      step1_title: "Выберите товар",
      step1_desc: "Найдите нужный товар и выберите подходящий тариф или срок.",
      step2_title: "Оплатите безопасно",
      step2_desc: "Оплатите картой, через PayPal или криптовалютой за пару секунд.",
      step3_title: "Получите доступ сразу",
      step3_desc: "Ключ автоматически появится в разделе «Мои заказы» и придёт на почту сразу после оплаты.",
      faq_eyebrow: "Поддержка",
      faq_heading: "Частые вопросы",
      faq1_q: "Как быстро я получу ключ?",
      faq1_a: "Выдача полностью автоматическая. Сразу после оплаты ключ появляется в разделе «Мои заказы» и отправляется на вашу почту.",
      faq2_q: "Где посмотреть прошлые заказы?",
      faq2_a: "Нажмите «Мои заказы» в верхнем меню, чтобы войти и получить доступ к ключам, загрузкам и подпискам.",
      faq3_q: "Какие способы оплаты доступны?",
      faq3_a: "Доступные способы — банковские карты, PayPal и криптовалюта — отображаются автоматически на этапе оплаты.",
      faq4_q: "Нужна помощь с активацией?",
      footer_tagline: "Автоматическая выдача цифровых товаров для геймеров и продвинутых пользователей.",
      footer_store: "Магазин",
      footer_all_products: "Все товары",
      footer_account: "Аккаунт",
      footer_subscriptions: "Подписки",
      footer_support: "Поддержка",
      footer_legal: "Документы",
      footer_terms: "Условия использования",
      footer_refund: "Политика возврата",
      footer_privacy: "Политика конфиденциальности",
      back_to_store: "Назад в магазин",
    },
    fr: {
      code: "FR",
      nav_home: "Accueil",
      nav_products: "Produits",
      nav_status: "Statut",
      status_eyebrow: "Suivi en direct",
      status_heading: "Statut des produits",
      status_all_online: "Tout en ligne",
      status_online: "En ligne",
      status_updating: "Mise à jour",
      status_offline: "Hors ligne",
      status_loading: "Chargement du statut...",
      status_updated: "Mis à jour",
      status_error: "Impossible de charger le statut.",
      status_discord_link: "Mises à jour sur Discord →",
      nav_how: "Comment ça marche",
      nav_faq: "FAQ",
      nav_orders: "Mes commandes",
      shop_now: "Voir la boutique",
      copy: "Copier",
      copied: "Copié !",
      announcement_text: "LIVRAISON INSTANTANÉE · Produits numériques automatisés 24/7",
      hero_badge: "EN LIGNE · LIVRAISON INSTANTANÉE",
      hero_heading: "Passez au niveau supérieur avec surge.uno. Vos clés en secondes.",
      hero_text: "Produits numériques premium avec livraison automatique instantanée, paiement chiffré et support 24/7.",
      browse_products: "Voir les produits",
      join_discord: "Rejoindre Discord",
      email_support: "Support par e-mail",
      stat_customers: "Clients",
      stat_instant: "Instantané",
      stat_delivery: "Livraison de clés",
      stat_store: "Boutique auto",
      stat_secure: "Sécurisé",
      stat_checkout: "Paiement direct",
      marquee_delivery: "Livraison instantanée",
      marquee_checkout: "Paiement chiffré sécurisé",
      marquee_portal: "Portail de commandes auto",
      marquee_247: "Disponible 24/7",
      marquee_payments: "Cartes, PayPal & Crypto",
      marquee_updates: "Mises à jour régulières",
      catalog_heading: "Produits",
      search_placeholder: "Rechercher des produits...",
      category_label: "Catégorie :",
      empty_products: "Aucun produit ne correspond à votre filtre.",
      starting_from: "À partir de",
      selected_plan: "Offre sélectionnée",
      buy_now: "Acheter",
      add_to_cart: "Ajouter au panier",
      select_plan: "Choisir une offre",
      description_heading: "Description",
      quantity_label: "Quantité",
      how_eyebrow: "Rapide & Automatisé",
      how_heading: "Comment ça marche",
      step1_title: "Choisissez un produit",
      step1_desc: "Parcourez le catalogue et sélectionnez l'offre ou la durée adaptée.",
      step2_title: "Payez en sécurité",
      step2_desc: "Réglez par carte, PayPal ou crypto en quelques secondes.",
      step3_title: "Accès immédiat",
      step3_desc: "Votre clé est livrée automatiquement dans votre compte et par e-mail juste après le paiement.",
      faq_eyebrow: "Support",
      faq_heading: "Questions fréquentes",
      faq1_q: "En combien de temps vais-je recevoir ma clé ?",
      faq1_a: "La livraison est entièrement automatisée. Dès que le paiement est validé, votre clé apparaît dans Mes commandes et par e-mail.",
      faq2_q: "Où retrouver mes commandes précédentes ?",
      faq2_a: "Cliquez sur « Mes commandes » dans la barre supérieure pour accéder à vos clés, téléchargements et abonnements.",
      faq3_q: "Quels moyens de paiement sont acceptés ?",
      faq3_a: "Les options disponibles — cartes bancaires, PayPal et crypto — s'affichent automatiquement lors du paiement.",
      faq4_q: "Besoin d'aide pour l'activation ?",
      footer_tagline: "Livraison automatisée de produits numériques pour joueurs et utilisateurs exigeants.",
      footer_store: "Boutique",
      footer_all_products: "Tous les produits",
      footer_account: "Compte",
      footer_subscriptions: "Abonnements",
      footer_support: "Support",
      footer_legal: "Légal",
      footer_terms: "Conditions d'utilisation",
      footer_refund: "Politique de remboursement",
      footer_privacy: "Politique de confidentialité",
      back_to_store: "Retour à la boutique",
    },
    pt: {
      code: "PT",
      nav_home: "Início",
      nav_products: "Produtos",
      nav_status: "Status",
      status_eyebrow: "Em tempo real",
      status_heading: "Status dos produtos",
      status_all_online: "Tudo online",
      status_online: "Online",
      status_updating: "Atualizando",
      status_offline: "Offline",
      status_loading: "Carregando status...",
      status_updated: "Atualizado",
      status_error: "Não foi possível carregar o status.",
      status_discord_link: "Atualizações no Discord →",
      nav_how: "Como funciona",
      nav_faq: "FAQ",
      nav_orders: "Meus pedidos",
      shop_now: "Ver loja",
      copy: "Copiar",
      copied: "Copiado!",
      announcement_text: "ENTREGA INSTANTÂNEA · Produtos digitais automatizados 24/7",
      hero_badge: "ONLINE · ENTREGA INSTANTÂNEA",
      hero_heading: "Suba de nível com surge.uno. Chaves em segundos.",
      hero_text: "Produtos digitais premium com entrega automática instantânea, checkout criptografado e suporte 24/7.",
      browse_products: "Ver produtos",
      join_discord: "Entrar no Discord",
      email_support: "Suporte por e-mail",
      stat_customers: "Clientes",
      stat_instant: "Instantâneo",
      stat_delivery: "Entrega de chaves",
      stat_store: "Loja automática",
      stat_secure: "Seguro",
      stat_checkout: "Pagamento direto",
      marquee_delivery: "Entrega instantânea",
      marquee_checkout: "Pagamento criptografado",
      marquee_portal: "Portal automático",
      marquee_247: "Disponível 24/7",
      marquee_payments: "Cartão, PayPal e Crypto",
      marquee_updates: "Atualizações frequentes",
      catalog_heading: "Produtos",
      search_placeholder: "Pesquisar produtos...",
      category_label: "Categoria:",
      empty_products: "Nenhum produto encontrado para este filtro.",
      starting_from: "A partir de",
      selected_plan: "Plano selecionado",
      buy_now: "Comprar",
      add_to_cart: "Adicionar ao carrinho",
      select_plan: "Escolha um plano / variante",
      description_heading: "Descrição",
      quantity_label: "Quantidade",
      how_eyebrow: "Rápido e automático",
      how_heading: "Como funciona",
      step1_title: "Escolha seu produto",
      step1_desc: "Navegue pelo catálogo e selecione o plano ou duração ideal.",
      step2_title: "Pague com segurança",
      step2_desc: "Pague com cartão, PayPal ou criptomoedas em segundos.",
      step3_title: "Acesso imediato",
      step3_desc: "Sua chave é entregue automaticamente na sua conta e e-mail logo após o pagamento.",
      faq_eyebrow: "Suporte",
      faq_heading: "Perguntas frequentes",
      faq1_q: "Em quanto tempo recebo minha chave?",
      faq1_a: "A entrega é totalmente automática. Assim que o pagamento é confirmado, sua chave aparece em Meus pedidos e no seu e-mail.",
      faq2_q: "Onde vejo meus pedidos anteriores?",
      faq2_a: "Clique em \"Meus pedidos\" no menu superior a qualquer momento para acessar suas chaves, downloads e assinaturas.",
      faq3_q: "Quais formas de pagamento são aceitas?",
      faq3_a: "As opções disponíveis — cartão, PayPal e criptomoedas — aparecem automaticamente no checkout.",
      faq4_q: "Precisa de ajuda para ativar?",
      footer_tagline: "Entrega automatizada de produtos digitais para gamers e usuários avançados.",
      footer_store: "Loja",
      footer_all_products: "Todos os produtos",
      footer_account: "Conta",
      footer_subscriptions: "Assinaturas",
      footer_support: "Suporte",
      footer_legal: "Legal",
      footer_terms: "Termos de serviço",
      footer_refund: "Política de reembolso",
      footer_privacy: "Política de privacidade",
      back_to_store: "Voltar à loja",
    },
  };

  var currentLang = "en";

  function detectLang() {
    try {
      var saved = localStorage.getItem("surge_lang");
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) return saved;
    } catch (_) {}

    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i] || "").toLowerCase().split("-")[0];
      if (SUPPORTED_LANGS.indexOf(tag) !== -1) return tag;
    }
    return "en";
  }

  function applyLang(lang, save) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    var dict = I18N[lang];
    document.documentElement.setAttribute("lang", lang);

    if (save) {
      try {
        localStorage.setItem("surge_lang", lang);
      } catch (_) {}
    }

    // Standard UI strings
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    // Default-only dashboard strings (only translate if owner left the default English text)
    document.querySelectorAll("[data-i18n-default]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-default");
      if (!el.hasAttribute("data-orig-text")) {
        el.setAttribute("data-orig-text", el.textContent.trim());
      }
      var orig = el.getAttribute("data-orig-text");
      if (orig === I18N.en[key] && dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update selector button flag & code
    var codeEl = document.querySelector("[data-lang-current-code]");
    if (codeEl) codeEl.textContent = dict.code;

    var flagHolder = document.querySelector("[data-lang-current-flag]");
    var activeOpt = document.querySelector('[data-lang-option="' + lang + '"]');
    if (flagHolder && activeOpt) {
      var optSvg = activeOpt.querySelector("svg");
      if (optSvg) flagHolder.innerHTML = optSvg.outerHTML;
    }

    document.querySelectorAll("[data-lang-option]").forEach(function (opt) {
      opt.setAttribute("aria-current", opt.getAttribute("data-lang-option") === lang ? "true" : "false");
    });

    if (typeof window.__surgeRenderStatus === "function") {
      window.__surgeRenderStatus();
    }
  }

  // Language dropdown interactions
  var langWrap = document.querySelector("[data-lang-selector]");
  if (langWrap) {
    var langToggle = langWrap.querySelector("[data-lang-toggle]");
    var langMenu = langWrap.querySelector("[data-lang-menu]");

    var setMenuOpen = function (open) {
      if (!langMenu || !langToggle) return;
      langMenu.hidden = !open;
      langToggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    if (langToggle && langMenu) {
      langToggle.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setMenuOpen(langMenu.hidden);
      });

      langMenu.querySelectorAll("[data-lang-option]").forEach(function (opt) {
        opt.addEventListener("click", function () {
          applyLang(opt.getAttribute("data-lang-option"), true);
          setMenuOpen(false);
        });
      });

      document.addEventListener("click", function (ev) {
        if (!langWrap.contains(ev.target)) setMenuOpen(false);
      });

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") setMenuOpen(false);
      });
    }
  }

  // Apply detected or saved language immediately
  applyLang(detectLang(), false);

  // Dark / Light mode toggle
  var themeToggle = document.querySelector("[data-theme-toggle]");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var curr = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      var next = curr === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("surge_theme", next);
      } catch (_) {}
    });
  }

  // Navbar scroll state
  var navbar = document.querySelector("[data-surge-navbar]");
  if (navbar) {
    var syncNav = function () {
      navbar.setAttribute("data-scrolled", window.scrollY > 18 ? "true" : "false");
    };
    syncNav();
    window.addEventListener("scroll", syncNav, { passive: true });
  }

  // Dismissible announcement bar
  var bar = document.querySelector("[data-announcement-bar]");
  if (bar) {
    try {
      if (sessionStorage.getItem("surge_bar_dismissed") === "1") {
        bar.hidden = true;
      }
    } catch (_) {}
    var closeBtn = bar.querySelector("[data-announcement-dismiss]");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        bar.hidden = true;
        try {
          sessionStorage.setItem("surge_bar_dismissed", "1");
        } catch (_) {}
      });
    }
  }

  // Copy promo code buttons
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-copy-code]");
    if (!btn) return;
    var code = btn.getAttribute("data-copy-code");
    if (!code) return;
    var label = btn.querySelector("[data-copy-label]") || btn;
    var original = btn.getAttribute("data-copy-original") || label.textContent;
    btn.setAttribute("data-copy-original", original);

    var done = function () {
      label.textContent = (I18N[currentLang] && I18N[currentLang].copied) || "Copied!";
      btn.setAttribute("data-copied", "true");
      window.setTimeout(function () {
        var restored = label.hasAttribute("data-i18n") && I18N[currentLang][label.getAttribute("data-i18n")];
        label.textContent = restored || original;
        btn.removeAttribute("data-copied");
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = code;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(ta);
      done();
    }
  });

  // Instant product search filter (respects Novinzo category filter's hidden state)
  var searchInput = document.querySelector("[data-product-search-input]");
  var productGrid = document.getElementById("product-grid");
  var emptyMsg = document.getElementById("category-empty");
  var countEl = document.querySelector("[data-product-count]");

  if (searchInput && productGrid) {
    var items = Array.prototype.slice.call(productGrid.querySelectorAll("[data-category-product]"));

    var applySearch = function () {
      var q = searchInput.value.trim().toLowerCase();
      var visible = 0;

      items.forEach(function (item) {
        var name = (item.getAttribute("data-product-search") || "").toLowerCase();
        var matchesSearch = q === "" || name.indexOf(q) !== -1;

        if (!matchesSearch) {
          item.setAttribute("data-search-hidden", "true");
          item.style.display = "none";
        } else {
          item.removeAttribute("data-search-hidden");
          item.style.display = "";
          if (!item.hidden) visible += 1;
        }
      });

      if (countEl) countEl.textContent = String(visible);
      if (emptyMsg) emptyMsg.hidden = visible !== 0;
    };

    searchInput.addEventListener("input", applySearch);

    var observer = new MutationObserver(function () {
      applySearch();
    });
    items.forEach(function (item) {
      observer.observe(item, { attributes: true, attributeFilter: ["hidden"] });
    });
  }

  // Sync displayed product header price when buyer selects a variant card
  var productPanel = document.querySelector("[data-product-actions]");
  if (productPanel) {
    var displayPrice = productPanel.querySelector("[data-live-variant-price]");
    var displayLabel = productPanel.querySelector("[data-live-variant-label]");
    if (displayPrice) {
      productPanel.addEventListener("change", function (ev) {
        var input = ev.target;
        if (!input || input.type !== "radio") return;
        var card = input.closest("[data-variant-price]");
        if (!card) return;
        var price = card.getAttribute("data-variant-price");
        if (price) {
          displayPrice.textContent = price;
          if (displayLabel) {
            displayLabel.setAttribute("data-i18n", "selected_plan");
            displayLabel.textContent = (I18N[currentLang] && I18N[currentLang].selected_plan) || "Selected plan";
          }
        }
      });
    }

    // Quantity stepper synced to Novinzo's native [data-quantity-for] radio inputs
    var stepper = productPanel.querySelector("[data-qty-stepper]");
    if (stepper) {
      var decBtn = stepper.querySelector("[data-qty-dec]");
      var incBtn = stepper.querySelector("[data-qty-inc]");
      var qtyVal = stepper.querySelector("[data-qty-value]");
      var backing = productPanel.querySelector("[data-quantity-backing]");
      var chosenQty = productPanel.querySelector("[data-chosen-quantity]");
      var MIN_QTY = 1;
      var MAX_QTY = 20;
      var currentQty = 1;

      var setQty = function (next) {
        currentQty = Math.max(MIN_QTY, Math.min(MAX_QTY, next));
        if (qtyVal) qtyVal.textContent = String(currentQty);
        if (decBtn) decBtn.disabled = currentQty <= MIN_QTY;
        if (incBtn) incBtn.disabled = currentQty >= MAX_QTY;
        if (chosenQty) chosenQty.textContent = currentQty > 1 ? "×" + currentQty : "";
        if (backing) {
          backing.querySelectorAll('[data-quantity-for] input[type="radio"][value="' + currentQty + '"]').forEach(function (radio) {
            radio.checked = true;
          });
        }
      };

      setQty(1);
      if (decBtn) {
        decBtn.addEventListener("click", function () {
          setQty(currentQty - 1);
        });
      }
      if (incBtn) {
        incBtn.addEventListener("click", function () {
          setQty(currentQty + 1);
        });
      }
    }
  }

  // Live Product Status section synced with assets/status.json
  var statusSection = document.querySelector("[data-status-section]");
  if (statusSection) {
    var statusUrl = statusSection.getAttribute("data-status-url");
    var statusList = statusSection.querySelector("[data-status-list]");
    var statusSummary = statusSection.querySelector("[data-status-summary]");
    var statusSummaryDot = statusSection.querySelector("[data-status-summary-dot]");
    var statusSummaryText = statusSection.querySelector("[data-status-summary-text]");
    var statusUpdated = statusSection.querySelector("[data-status-updated]");
    var cachedStatusData = null;

    var escapeHtml = function (str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    };

    var renderStatus = function () {
      if (!cachedStatusData || !statusList) return;
      var dict = I18N[currentLang] || I18N.en;
      var products = Array.isArray(cachedStatusData.products) ? cachedStatusData.products : [];
      var updatingCount = 0;
      var offlineCount = 0;

      var html = products.map(function (p) {
        var st = String(p.status || "online").toLowerCase();
        var pillClass = "surge-pill-online";
        var dotClass = "surge-dot-live";
        var label = dict.status_online || "Online";

        if (st === "offline") {
          offlineCount++;
          pillClass = "surge-pill-offline";
          dotClass = "surge-dot-offline";
          label = dict.status_offline || "Offline";
        } else if (st === "updating") {
          updatingCount++;
          pillClass = "surge-pill-updating";
          dotClass = "surge-dot-updating";
          label = dict.status_updating || "Updating";
        }

        var href = p.slug ? "/products/" + encodeURIComponent(p.slug) : "/#products";
        var noteHtml = p.note
          ? '<p class="text-xs text-slate-400 truncate mt-0.5">' + escapeHtml(p.note) + "</p>"
          : "";

        return (
          '<a href="' + href + '" class="surge-status-row flex items-center justify-between gap-4 rounded-2xl px-5 py-4">' +
            '<div class="min-w-0">' +
              '<p class="text-sm font-bold text-white truncate">' + escapeHtml(p.name) + "</p>" +
              noteHtml +
            "</div>" +
            '<span class="' + pillClass + ' inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] shrink-0">' +
              '<span class="size-1.5 rounded-full ' + dotClass + '" aria-hidden="true"></span>' +
              escapeHtml(label) +
            "</span>" +
          "</a>"
        );
      }).join("");

      statusList.innerHTML = html;

      if (statusSummary && statusSummaryDot && statusSummaryText) {
        statusSummary.className = "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.06em]";
        if (offlineCount > 0) {
          statusSummary.classList.add("surge-pill-offline");
          statusSummaryDot.className = "size-2 rounded-full surge-dot-offline";
          statusSummaryText.textContent = offlineCount + " " + (dict.status_offline || "Offline");
        } else if (updatingCount > 0) {
          statusSummary.classList.add("surge-pill-updating");
          statusSummaryDot.className = "size-2 rounded-full surge-dot-updating";
          statusSummaryText.textContent = updatingCount + " " + (dict.status_updating || "Updating");
        } else {
          statusSummary.classList.add("surge-pill-online");
          statusSummaryDot.className = "size-2 rounded-full surge-dot-live";
          statusSummaryText.textContent = dict.status_all_online || "All Online";
        }
      }

      if (statusUpdated && cachedStatusData.updated_at) {
        var d = new Date(cachedStatusData.updated_at);
        if (!isNaN(d.getTime())) {
          statusUpdated.textContent = (dict.status_updated || "Updated") + ": " + d.toLocaleDateString();
        }
      }
    };

    window.__surgeRenderStatus = renderStatus;

    if (statusUrl) {
      fetch(statusUrl + (statusUrl.indexOf("?") === -1 ? "?" : "&") + "t=" + Date.now(), { cache: "no-store" })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then(function (json) {
          cachedStatusData = json;
          renderStatus();
        })
        .catch(function () {
          var dict = I18N[currentLang] || I18N.en;
          if (statusList) {
            statusList.innerHTML =
              '<div class="surge-status-row flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-sm text-slate-400">' +
                escapeHtml(dict.status_error || "Could not load status.") +
              "</div>";
          }
        });
    }
  }
})();
