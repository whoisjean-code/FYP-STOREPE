/* =====================================================================
   VIDEO DEL INICIO · FYP CORP · contenido editable
   ---------------------------------------------------------------------
   REAL_MEDIA: videos (.mp4) y fotos (.png / .jpg) reales, por escena.
     1. Exporta el archivo desde Canva y súbelo a la carpeta video-assets/
        del repositorio con el nombre que aparece en src (o cambia el nombre aquí)
     2. Al publicar, la web lo usa sola. Si falta src se usa fallbackSrc, y si
        faltan los dos se ve la animación 3D de siempre
     Medidas y peso recomendados: video-assets/LEEME.md
   SUBTITLES_I18N: subtítulos por idioma del menú (segundos de inicio y fin).
     tts es lo que lee la voz cuando se dice distinto de como se escribe
   No hace falta reconstruir cine.js después de editar este archivo.
   ===================================================================== */
{
  const REAL_MEDIA = {
    // 0:02 - 0:07 | Identidad global e importación
    globalIntro: {
      type: "video",
      src: "/video-assets/clip01_global.mp4",
      fallbackSrc: "/video-assets/clip01_global.jpg",
      overlayOpacity: 0.58,
    },
    // 0:07 - 0:12 | Tendencias internacionales (bebidas y snacks en tendencia)
    tendencias: {
      type: "video",
      src: "/video-assets/clip02_tendencias.mp4",
      fallbackSrc: "/video-assets/clip02_tendencias.jpg",
      overlayOpacity: 0.55,
    },
    // 0:13 - 0:19 | Producto estrella real (Popping Jacky: lata, vaso o PNG sin fondo de Canva)
    productoHero: {
      type: "image", // "video" si usas /video-assets/clip03_producto.mp4
      src: "/video-assets/clip03_productos_reales.png",
      fallbackSrc: "/video-assets/clip03_producto.mp4",
      isCutoutPng: true, // flota suave con brillo dorado detrás
    },
    // 0:19 - 0:24 | Respaldo formal (almacén, cajas selladas, registro sanitario, boleta o factura)
    garantiaFormal: {
      type: "video",
      src: "/video-assets/clip04_garantia_almacen.mp4",
      fallbackSrc: "/video-assets/clip04_confianza_real.png",
      overlayOpacity: 0.60,
    },
    // 0:29 - 0:32 | Sede central en Huancayo, Junín (tarjeta junto al mapa del Perú)
    sedeHuancayo: {
      type: "image",
      src: "/video-assets/clip05_sede_huancayo.jpg",
      fallbackSrc: "/video-assets/clip05_sede_huancayo.mp4",
      overlayOpacity: 0.45,
    },
    // 0:35 - 0:37 | Logística y envíos a todo el Perú
    enviosPeru: {
      type: "video",
      src: "/video-assets/clip06_envios_peru.mp4",
      fallbackSrc: "/video-assets/clip06_envios_peru.jpg",
      overlayOpacity: 0.55,
    },
    // 0:37 - 0:41 | Venta mayorista (B2B, cajas y tiendas) y por unidad (B2C)
    mayoristaB2B: {
      type: "video",
      src: "/video-assets/clip07_mayorista_b2b.mp4",
      fallbackSrc: "/video-assets/clip07_mayorista_real.png",
      overlayOpacity: 0.58,
    },
  };

  const SUBTITLES_I18N = {
    es: [
      { start: 2, end: 7, text: "Somos FYP CORP, importadores y distribuidores de marcas internacionales." },
      { start: 7, end: 12, text: "Buscamos lo que es tendencia en el mundo y lo traemos para ti." },
      { start: 12, end: 16, text: "Hoy disfrutas Popping Jacky, auténtico té con perlas explosivas de jugo..." },
      { start: 16, end: 19, text: "...y muy pronto llegarán muchas más marcas globales a nuestro catálogo." },
      { start: 19, end: 24, text: "Todo es 100% original, con registro sanitario y boleta o factura." },
      { start: 24, end: 29, text: "Comprar es fácil, rápido y con atención personalizada." },
      { start: 29, end: 32, text: "Nuestra sede central está en Huancayo, corazón comercial de Junín..." },
      { start: 32, end: 35, text: "...y estamos en constante expansión hacia nuevas plazas." },
      { start: 35, end: 37, text: "Realizamos envíos seguros a todo el Perú." },
      { start: 37, end: 41, text: "Al por mayor para tu negocio, o por unidad para disfrutar hoy." },
      { start: 41, end: 46, text: "FYP CORP. Cotiza hoy por WhatsApp.", tts: "F-Y-P Corp, cotiza hoy por WhatsApp." },
    ],
    en: [
      { start: 2, end: 7, text: "We are FYP CORP, importers and distributors of international brands." },
      { start: 7, end: 12, text: "We source global trends and bring them directly to you." },
      { start: 12, end: 16, text: "Today you enjoy Popping Jacky, authentic tea with bursting juice pearls..." },
      { start: 16, end: 19, text: "...and many more global brands are arriving in our catalog very soon." },
      { start: 19, end: 24, text: "Everything is 100% original, with health registration and official invoice." },
      { start: 24, end: 29, text: "Buying is easy, fast, and backed by personalized service." },
      { start: 29, end: 32, text: "Our headquarters are in Huancayo, the commercial heart of Junín..." },
      { start: 32, end: 35, text: "...and we are constantly expanding into new markets." },
      { start: 35, end: 37, text: "We offer reliable shipping across all of Peru." },
      { start: 37, end: 41, text: "Wholesale for your business, or single units to enjoy today." },
      { start: 41, end: 46, text: "FYP CORP. Request a quote today on WhatsApp." },
    ],
    pt: [
      { start: 2, end: 7, text: "Somos a FYP CORP, importadores e distribuidores de marcas internacionais." },
      { start: 7, end: 12, text: "Buscamos o que é tendência no mundo e trazemos para você." },
      { start: 12, end: 16, text: "Hoje você aproveita Popping Jacky, chá autêntico com pérolas explosivas de suco..." },
      { start: 16, end: 19, text: "...e muito em breve chegarão muitas outras marcas globais ao nosso catálogo." },
      { start: 19, end: 24, text: "Tudo é 100% original, com registro sanitário e nota fiscal oficial." },
      { start: 24, end: 29, text: "Comprar é fácil, rápido e com atendimento personalizado." },
      { start: 29, end: 32, text: "Nossa sede central fica em Huancayo, o coração comercial de Junín..." },
      { start: 32, end: 35, text: "...e estamos em constante expansão para novos mercados." },
      { start: 35, end: 37, text: "Realizamos envios seguros para todo o Peru." },
      { start: 37, end: 41, text: "No atacado para o seu negócio, ou por unidade para aproveitar hoje." },
      { start: 41, end: 46, text: "FYP CORP. Faça sua cotação hoje pelo WhatsApp." },
    ],
    "zh-CN": [
      { start: 2, end: 7, text: "我们是 FYP CORP，国际品牌的进口商与经销商。" },
      { start: 7, end: 12, text: "我们发掘全球热门趋势，并将其直接带给您。" },
      { start: 12, end: 16, text: "今天您能畅享 Popping Jacky，正宗茶饮搭配爆汁果味爆爆珠……" },
      { start: 16, end: 19, text: "……更多全球知名品牌也即将加入我们的产品目录。" },
      { start: 19, end: 24, text: "所有产品 100% 原装正品，具备卫生注册许可并开具正规发票。" },
      { start: 24, end: 29, text: "采购简单快捷，并享有专属一对一客户服务。" },
      { start: 29, end: 32, text: "我们的总部位于胡宁大区的商业中心——万卡约……" },
      { start: 32, end: 35, text: "……并持续向更多新市场稳步拓展。" },
      { start: 35, end: 37, text: "我们提供覆盖全秘鲁的安全物流配送。" },
      { start: 37, end: 41, text: "支持商业批发采购，也支持零售单罐即刻畅享。" },
      { start: 41, end: 46, text: "FYP CORP，立即通过 WhatsApp 获取报价。" },
    ],
    ja: [
      { start: 2, end: 7, text: "私たちはFYP CORP、国際ブランドの輸入・販売代理店です。" },
      { start: 7, end: 12, text: "世界の最新トレンドを発掘し、あなたのもとへお届けします。" },
      { start: 12, end: 16, text: "今楽しめるのはPopping Jacky、果汁が弾けるボバ入りの本格ティー…" },
      { start: 16, end: 19, text: "…そして間もなく、さらに多くのグローバルブランドが登場します。" },
      { start: 19, end: 24, text: "すべて100%正規品、衛生登録済みで公式請求書・領収書を発行します。" },
      { start: 24, end: 29, text: "ご注文は簡単・スピーディー、専任スタッフが丁寧に対応します。" },
      { start: 29, end: 32, text: "本社はフニン県商業の中心地、ワンカヨに構えています…" },
      { start: 32, end: 35, text: "…そして新たな市場へと絶えず拡大を続けています。" },
      { start: 35, end: 37, text: "ペルー全土へ安全・確実に配送いたします。" },
      { start: 37, end: 41, text: "ビジネス向けの卸売から、今すぐ楽しめる単品購入まで対応。" },
      { start: 41, end: 46, text: "FYP CORP。今すぐWhatsAppでお見積もりをご相談ください。" },
    ],
    ko: [
      { start: 2, end: 7, text: "저희는 글로벌 브랜드를 수입·유통하는 FYP CORP입니다." },
      { start: 7, end: 12, text: "전 세계의 최신 트렌드를 찾아 여러분께 직접 전해드립니다." },
      { start: 12, end: 16, text: "지금 즐기시는 Popping Jacky는 과즙이 톡 터지는 보바가 담긴 정통 티입니다..." },
      { start: 16, end: 19, text: "…그리고 곧 더 많은 글로벌 브랜드가 저희 카탈로그에 합류합니다." },
      { start: 19, end: 24, text: "모든 제품은 100% 정품이며, 위생 등록과 정식 세금계산서 발행을 보장합니다." },
      { start: 24, end: 29, text: "구매는 쉽고 빠르며, 맞춤형 전담 상담을 지원합니다." },
      { start: 29, end: 32, text: "본사는 후닌 지역의 상업 중심지인 우앙카요에 위치해 있으며..." },
      { start: 32, end: 35, text: "…새로운 시장으로 끊임없이 확장하고 있습니다." },
      { start: 35, end: 37, text: "페루 전역으로 안전하게 배송해 드립니다." },
      { start: 37, end: 41, text: "비즈니스를 위한 도매 주문부터 오늘 바로 즐기는 낱개 구매까지 가능합니다." },
      { start: 41, end: 46, text: "FYP CORP. 지금 WhatsApp으로 견적을 문의하세요." },
    ],
    fr: [
      { start: 2, end: 7, text: "Nous sommes FYP CORP, importateurs et distributeurs de marques internationales." },
      { start: 7, end: 12, text: "Nous dénichons les tendances mondiales pour vous les apporter." },
      { start: 12, end: 16, text: "Aujourd'hui, savourez Popping Jacky, un thé authentique aux perles de jus éclatantes..." },
      { start: 16, end: 19, text: "...et de nombreuses autres marques mondiales rejoindront bientôt notre catalogue." },
      { start: 19, end: 24, text: "Tout est 100 % original, avec enregistrement sanitaire et facture officielle." },
      { start: 24, end: 29, text: "Commander est simple, rapide et accompagné d'un service personnalisé." },
      { start: 29, end: 32, text: "Notre siège central est à Huancayo, cœur commercial de Junín..." },
      { start: 32, end: 35, text: "...et nous sommes en constante expansion vers de nouveaux marchés." },
      { start: 35, end: 37, text: "Nous assurons des livraisons sécurisées dans tout le Pérou." },
      { start: 37, end: 41, text: "En gros pour votre commerce, ou à l'unité pour en profiter dès aujourd'hui." },
      { start: 41, end: 46, text: "FYP CORP. Demandez votre devis dès aujourd'hui sur WhatsApp." },
    ],
    de: [
      { start: 2, end: 7, text: "Wir sind FYP CORP, Importeure und Distributoren internationaler Marken." },
      { start: 7, end: 12, text: "Wir spüren weltweite Trends auf und bringen sie direkt zu Ihnen." },
      { start: 12, end: 16, text: "Heute genießen Sie Popping Jacky, echten Tee mit platzenden Fruchtsaftperlen..." },
      { start: 16, end: 19, text: "...und schon bald erweitern viele weitere globale Marken unser Sortiment." },
      { start: 19, end: 24, text: "Alles ist 100 % original, gesundheitsbehördlich registriert und mit offizieller Rechnung." },
      { start: 24, end: 29, text: "Der Einkauf ist einfach, schnell und mit persönlicher Betreuung." },
      { start: 29, end: 32, text: "Unser Hauptsitz befindet sich in Huancayo, dem wirtschaftlichen Herzen von Junín..." },
      { start: 32, end: 35, text: "...und wir expandieren stetig in neue Märkte." },
      { start: 35, end: 37, text: "Wir liefern zuverlässig und sicher in ganz Peru." },
      { start: 37, end: 41, text: "Im Großhandel für Ihr Geschäft oder einzeln zum sofortigen Genießen." },
      { start: 41, end: 46, text: "FYP CORP. Fordern Sie noch heute Ihr Angebot per WhatsApp an." },
    ],
  };

  window.FYP_VIDEO = { REAL_MEDIA, SUBTITLES_I18N };
}
