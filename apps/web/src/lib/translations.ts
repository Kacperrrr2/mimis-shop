export type Lang = "en" | "pl";

const t = {
  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    nav: {
      products: { en: "Products", pl: "Produkty" },
      forBusiness: { en: "For Business", pl: "Dla Firm" },
      howItWorks: { en: "How It Works", pl: "Jak To Działa" },
      aboutUs: { en: "About Us", pl: "O Nas" },
      contact: { en: "Contact", pl: "Kontakt" },
    },
    openMenu: { en: "Open menu", pl: "Otwórz menu" },
    closeMenu: { en: "Close menu", pl: "Zamknij menu" },
    accountMenu: { en: "Account menu", pl: "Menu konta" },
    myOrders: { en: "My orders", pl: "Moje zamówienia" },
    myAccount: { en: "My account", pl: "Moje konto" },
    logOut: { en: "Log out", pl: "Wyloguj się" },
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    tagline: {
      en: "Personalized products for meaningful moments and memorable brands.",
      pl: "Spersonalizowane produkty na wyjątkowe chwile i niezapomniane marki.",
    },
    shop: { en: "Shop", pl: "Sklep" },
    magnets: { en: "Magnets", pl: "Magnesy" },
    toteBags: { en: "Tote Bags", pl: "Torby" },
    creativeKits: { en: "Creative Kits", pl: "Zestawy Kreatywne" },
    forBusinesses: { en: "For Businesses", pl: "Dla Firm" },
    information: { en: "Information", pl: "Informacje" },
    aboutUs: { en: "About Us", pl: "O Nas" },
    shippingDelivery: { en: "Shipping & Delivery", pl: "Wysyłka i Dostawa" },
    returnsRefunds: { en: "Returns & Refunds", pl: "Zwroty i Reklamacje" },
    contact: { en: "Contact", pl: "Kontakt" },
    legal: { en: "Legal", pl: "Prawo" },
    privacyPolicy: { en: "Privacy Policy", pl: "Polityka Prywatności" },
    termsConditions: { en: "Terms & Conditions", pl: "Regulamin" },
    returnsPolicy: { en: "Returns Policy", pl: "Polityka Zwrotów" },
    allRightsReserved: { en: "All rights reserved.", pl: "Wszelkie prawa zastrzeżone." },
    privacy: { en: "Privacy", pl: "Prywatność" },
    terms: { en: "Terms", pl: "Regulamin" },
    cookies: { en: "Cookies", pl: "Cookies" },
  },

  // ── Home ──────────────────────────────────────────────────────────────────
  home: {
    adminPanel: { en: "Admin panel", pl: "Panel administratora" },
    heroTagline: { en: "Your moments. Your ideas.", pl: "Twoje chwile. Twoje pomysły." },
    heroTitle: { en: "Made to stick.", pl: "Stworzone, by trwać." },
    heroSub: {
      en: "Personalized magnets for memories, celebrations and brands.",
      pl: "Spersonalizowane magnesy na wspomnienia, świętowania i marki.",
    },
    heroBtn: { en: "Create your magnet →", pl: "Stwórz swój magnes →" },
    categoriesLabel: { en: "For You", pl: "Dla Ciebie" },
    categoriesTitle: { en: "Magnets for every moment", pl: "Magnesy na każdą chwilę" },
    categoriesSub: {
      en: "Create something personal, memorable and uniquely yours.",
      pl: "Stwórz coś osobistego, niezapomnianego i wyjątkowego.",
    },
    categories: {
      specialOccasions: {
        title: { en: "Special Occasions", pl: "Wyjątkowe Okazje" },
        sub: {
          en: "Personalized magnets for weddings, birthdays & celebrations",
          pl: "Spersonalizowane magnesy na wesela, urodziny i uroczystości",
        },
      },
      forBusiness: {
        title: { en: "For Your Business", pl: "Dla Twojej Firmy" },
        sub: {
          en: "Custom branded magnets that keep your business visible",
          pl: "Magnesy z logo firmy, które zwiększają jej widoczność",
        },
      },
      inLovingMemory: {
        title: { en: "In Loving Memory", pl: "Ku Pamięci" },
        sub: {
          en: "Meaningful keepsake magnets to remember someone special",
          pl: "Pamiątkowe magnesy, by pamiętać kogoś wyjątkowego",
        },
      },
      moreToDiscover: {
        title: { en: "More to discover", pl: "Odkryj więcej" },
        sub: {
          en: "Personalized gifts and creative extras, from tote bags to DIY kits and more.",
          pl: "Spersonalizowane upominki i kreatywne dodatki — torby, zestawy DIY i więcej.",
        },
      },
    },
    howItWorksTitle: { en: "How It Works", pl: "Jak To Działa" },
    steps: [
      {
        title: { en: "Choose a product", pl: "Wybierz produkt" },
        desc: { en: "Select the product, size and quantity.", pl: "Wybierz produkt, rozmiar i ilość." },
      },
      {
        title: { en: "Add your design", pl: "Dodaj swój projekt" },
        desc: { en: "Upload your image or logo and add text.", pl: "Prześlij swoje zdjęcie lub logo i dodaj tekst." },
      },
      {
        title: { en: "Place your order", pl: "Złóż zamówienie" },
        desc: { en: "Choose delivery and complete payment.", pl: "Wybierz dostawę i dokonaj płatności." },
      },
      {
        title: { en: "We take care of the rest", pl: "My zajmiemy się resztą" },
        desc: { en: "We create, print and deliver with care.", pl: "Tworzymy, drukujemy i dostarczamy z troską." },
      },
    ],
    bulkTitle: { en: "Need larger quantities?", pl: "Potrzebujesz większych ilości?" },
    bulkSub: {
      en: "We offer attractive pricing for businesses, agencies, schools, restaurants and event organizers.",
      pl: "Oferujemy atrakcyjne ceny dla firm, agencji, szkół, restauracji i organizatorów wydarzeń.",
    },
    bulkBtn: { en: "REQUEST A QUOTE", pl: "ZAPYTAJ O WYCENĘ" },
    bulkFeatures: [
      { title: { en: "Custom quote", pl: "Indywidualna wycena" }, sub: { en: "Tailored to your needs", pl: "Dopasowana do Twoich potrzeb" } },
      { title: { en: "Fast turnaround", pl: "Szybka realizacja" }, sub: { en: "Clear timelines", pl: "Jasne terminy" } },
      { title: { en: "Full support", pl: "Pełne wsparcie" }, sub: { en: "From design to delivery", pl: "Od projektu do dostawy" } },
      { title: { en: "Step-by-step help", pl: "Pomoc krok po kroku" }, sub: { en: "We assist at every stage", pl: "Pomagamy na każdym etapie" } },
    ],
  },

  // ── Shop ──────────────────────────────────────────────────────────────────
  shop: {
    seoTitle: { en: "Shop — Personalized Products", pl: "Sklep — Spersonalizowane Produkty" },
    seoDesc: {
      en: "Browse our full range of personalized magnets, tote bags and creative kits. Custom printing for every occasion.",
      pl: "Przeglądaj nasz pełny asortyment spersonalizowanych magnesów, toreb i zestawów kreatywnych.",
    },
    label: { en: "MIMI Print Studio", pl: "MIMI Print Studio" },
    heading: { en: "Personalized products", pl: "Spersonalizowane produkty" },
    subheading: { en: "Lightweight catalogue · bulk-ready", pl: "Lekki katalog · gotowy na zamówienia hurtowe" },
    loading: { en: "Loading products…", pl: "Ładowanie produktów…" },
    error: {
      en: "Could not load products. Start the API and seed MongoDB.",
      pl: "Nie udało się załadować produktów. Uruchom API i uzupełnij bazę danych.",
    },
    from: { en: "from", pl: "od" },
  },

  // ── Product ───────────────────────────────────────────────────────────────
  product: {
    loading: { en: "Loading…", pl: "Ładowanie…" },
    notFound: { en: "Product not found.", pl: "Nie znaleziono produktu." },
    quantity: { en: "Quantity", pl: "Ilość" },
    uploadLabel: { en: "Upload your design", pl: "Prześlij swój projekt" },
    uploadPrompt: { en: "Click to upload your design", pl: "Kliknij, aby przesłać projekt" },
    uploadHint: { en: "JPG, PNG, PDF — max 10MB", pl: "JPG, PNG, PDF — maks. 10MB" },
    uploadDone: { en: "✓ Design uploaded", pl: "✓ Projekt przesłany" },
    uploadRemove: { en: "Remove", pl: "Usuń" },
    uploading: { en: "Uploading…", pl: "Przesyłanie…" },
    uploadError: { en: "Upload failed. Please try again.", pl: "Przesyłanie nie powiodło się. Spróbuj ponownie." },
    ownDesign: { en: "My design", pl: "Mój projekt" },
    uploadCustomFirst: { en: "Upload your design to continue.", pl: "Prześlij swój projekt, aby kontynuować." },
    customTextLabel: { en: "Text to print on the tote", pl: "Tekst do nadruku na torbie" },
    customTextPlaceholder: { en: "Enter the text you would like printed", pl: "Wpisz tekst, który chcesz wydrukować" },
    customTextHint: { en: "Add a quote, poem, or name (up to 25 characters). We’ll send you an image of the final design after you place your order.", pl: "Dodaj cytat, wiersz lub imię (maksymalnie 25 znaków). Po złożeniu zamówienia prześlemy Ci obraz finalnego projektu." },
    magnetTypeLabel: { en: "Magnet type", pl: "Rodzaj magnesu" },
    memoryMagnet: { en: "Memory magnet", pl: "Magnes pamiątkowy" },
    businessMagnet: { en: "Business magnet", pl: "Magnes firmowy" },
    magnetSizeLabel: { en: "Size", pl: "Rozmiar" },
    addToCart: { en: "ADD TO CART", pl: "DODAJ DO KOSZYKA" },
    seoPriceSuffix: { en: "personalized printing from", pl: "personalizowany druk od" },
    leadTimeMagnet: { en: "⏱ Ready in 2–4 business days", pl: "⏱ Realizacja w 2–4 dni robocze" },
    leadTimeOther: { en: "⏱ Made to order — processing time 1–2 weeks", pl: "⏱ Produkt na zamówienie — czas realizacji 1–2 tygodnie" },
  },

  // ── Cart ──────────────────────────────────────────────────────────────────
  cart: {
    seoTitle: { en: "Your Cart", pl: "Twój Koszyk" },
    heading: { en: "Your cart", pl: "Twój koszyk" },
    empty: { en: "Your cart is empty.", pl: "Twój koszyk jest pusty." },
    browseProducts: { en: "Browse products", pl: "Przeglądaj produkty" },
    each: { en: "PLN each", pl: "PLN / szt." },
    remove: { en: "Remove", pl: "Usuń" },
    summary: { en: "Summary", pl: "Podsumowanie" },
    total: { en: "Total", pl: "Łącznie" },
    checkout: { en: "CHECKOUT", pl: "DO KASY" },
  },

  // ── Checkout ──────────────────────────────────────────────────────────────
  checkout: {
    heading: { en: "Checkout", pl: "Zamówienie" },
    emptyCart: { en: "Your cart is empty.", pl: "Twój koszyk jest pusty." },
    backToShop: { en: "Back to shop", pl: "Wróć do sklepu" },
    signInPrompt: {
      en: "to save your order history. You can also continue as a guest.",
      pl: "aby zapisać historię zamówień. Możesz też kontynuować jako gość.",
    },
    signIn: { en: "Sign in", pl: "Zaloguj się" },
    shippingDetails: { en: "Shipping details", pl: "Dane dostawy" },
    firstName: { en: "First name", pl: "Imię" },
    lastName: { en: "Last name", pl: "Nazwisko" },
    email: { en: "Email", pl: "E-mail" },
    street: { en: "Street and number", pl: "Ulica i numer" },
    postalCode: { en: "Postal code", pl: "Kod pocztowy" },
    city: { en: "City", pl: "Miasto" },
    notes: { en: "Order notes (optional)", pl: "Uwagi do zamówienia (opcjonalnie)" },
    orderSummary: { en: "Order summary", pl: "Podsumowanie zamówienia" },
    subtotal: { en: "Subtotal", pl: "Wartość produktów" },
    shipping: { en: "Shipping", pl: "Dostawa" },
    shippingFree: { en: "Free", pl: "Gratis" },
    total: { en: "Total", pl: "Łącznie" },
    continueToPayment: { en: "CONTINUE TO PAYMENT", pl: "PRZEJDŹ DO PŁATNOŚCI" },
    creating: { en: "Creating order…", pl: "Tworzenie zamówienia…" },
    stripeNote: {
      en: "You will be redirected to Stripe's secure payment page.",
      pl: "Zostaniesz przekierowany na bezpieczną stronę płatności Stripe.",
    },
    errorEmpty: { en: "Your cart is empty.", pl: "Twój koszyk jest pusty." },
    errorGeneric: { en: "Something went wrong. Please try again.", pl: "Coś poszło nie tak. Spróbuj ponownie." },
    leadTimeNotice: { en: "🕐 Some items are made to order and may take 1–2 weeks to process before shipping.", pl: "🕐 Niektóre produkty są wykonywane na zamówienie i mogą wymagać 1–2 tygodni realizacji przed wysyłką." },
  },

  // ── Order Confirmation ────────────────────────────────────────────────────
  orderConfirmation: {
    cancellationInfoTitle: { en: "Cancel or refund this order", pl: "Anulowanie zamówienia i zwrot płatności" },
    cancellationInfo: { en: "Made-to-order items can be cancelled within 24 hours of ordering. If you have paid, we request a refund to your original payment method. Your bank may take additional time to post it. This 24-hour option is separate from any rights provided by law.", pl: "Produkty wykonywane na zamówienie można anulować w ciągu 24 godzin od złożenia zamówienia. Jeśli płatność została dokonana, zlecimy zwrot tą samą metodą. Bank może potrzebować dodatkowego czasu na zaksięgowanie zwrotu. Ta 24-godzinna możliwość jest niezależna od praw wynikających z przepisów." },
    cancelOrder: { en: "Cancel order", pl: "Anuluj zamówienie" },
    retryRefund: { en: "Retry refund", pl: "Ponów zwrot" },
    cancelling: { en: "Cancelling…", pl: "Anulowanie…" },
    cancelConfirm: { en: "Cancel this order? If you paid, a refund will be requested to your original payment method.", pl: "Anulować to zamówienie? Jeśli płatność została dokonana, zlecimy zwrot tą samą metodą." },
    cancelError: { en: "Could not cancel this order. Please try again or contact us.", pl: "Nie udało się anulować zamówienia. Spróbuj ponownie lub skontaktuj się z nami." },
    orderCancelled: { en: "This order has been cancelled.", pl: "To zamówienie zostało anulowane." },
    refundProcessing: { en: "Your refund has been requested and is processing.", pl: "Zwrot został zlecony i jest przetwarzany." },
    refundSucceeded: { en: "Your refund was processed to the original payment method. Your bank may take additional time to show it.", pl: "Zwrot został zrealizowany tą samą metodą płatności. Bank może potrzebować dodatkowego czasu, aby go wyświetlić." },
    cancellationWindowEnded: { en: "The 24-hour cancellation option has ended. Contact us if you need help.", pl: "Minął 24-godzinny okres anulowania. Skontaktuj się z nami, jeśli potrzebujesz pomocy." },
    retrying: { en: "Preparing secure payment…", pl: "Przygotowywanie bezpiecznej płatności…" },
    tryAgainError: { en: "Could not restart payment. Please try again.", pl: "Nie udało się ponowić płatności. Spróbuj ponownie." },
    paymentFailed: { en: "Payment was not completed. You can retry payment for this order.", pl: "Płatność nie została zakończona. Możesz ponowić płatność za to zamówienie." },
    loading: { en: "Loading order…", pl: "Ładowanie zamówienia…" },
    loadError: { en: "Could not load order.", pl: "Nie udało się załadować zamówienia." },
    backToShop: { en: "Back to shop", pl: "Wróć do sklepu" },
    cancelledTitle: { en: "Payment cancelled", pl: "Płatność anulowana" },
    cancelledSub: {
      en: "Your order was not charged. You can try again or contact us if you need help.",
      pl: "Zamówienie nie zostało obciążone. Możesz spróbować ponownie lub skontaktować się z nami.",
    },
    tryAgain: { en: "Try again", pl: "Spróbuj ponownie" },
    confirmedTitle: { en: "Order confirmed", pl: "Zamówienie potwierdzone" },
    confirmedSub: {
      en: "Thank you! Your order",
      pl: "Dziękujemy! Twoje zamówienie",
    },
    confirmedSub2: {
      en: "has been received.",
      pl: "zostało przyjęte.",
    },
    paymentSuccess: { en: "Payment was successful.", pl: "Płatność przebiegła pomyślnie." },
    paymentPending: { en: "We're waiting for payment confirmation.", pl: "Oczekujemy na potwierdzenie płatności." },
    orderDetails: { en: "Order details", pl: "Szczegóły zamówienia" },
    total: { en: "Total", pl: "Łącznie" },
    continueShopping: { en: "Continue shopping", pl: "Kontynuuj zakupy" },
    myOrders: { en: "My orders", pl: "Moje zamówienia" },
  },

  // ── Account ───────────────────────────────────────────────────────────────
  account: {
    heading: { en: "My account", pl: "Moje konto" },
    logOut: { en: "Log out", pl: "Wyloguj się" },
    orderHistory: { en: "Order history", pl: "Historia zamówień" },
    loadingOrders: { en: "Loading orders…", pl: "Ładowanie zamówień…" },
    noOrders: { en: "No orders yet.", pl: "Brak zamówień." },
    ordersError: { en: "Could not load your orders. Please try again.", pl: "Nie udało się wczytać zamówień. Spróbuj ponownie." },
    order: { en: "Order", pl: "Zamówienie" },
    total: { en: "Total", pl: "Łącznie" },
    loading: { en: "Loading…", pl: "Ładowanie…" },
    login: { en: "Login", pl: "Zaloguj się" },
    register: { en: "Register", pl: "Zarejestruj się" },
  },

  // ── Business ──────────────────────────────────────────────────────────────
  business: {
    seoTitle: { en: "Bulk & Business Orders", pl: "Zamówienia Hurtowe i Firmowe" },
    seoDesc: {
      en: "Custom branded magnets, tote bags and creative kits for businesses, events and schools. Request a tailored bulk quote.",
      pl: "Magnesy z logo, torby i zestawy kreatywne dla firm, wydarzeń i szkół. Zapytaj o indywidualną wycenę.",
    },
    label: { en: "B2B & BULK", pl: "B2B I HURTOWO" },
    heading: { en: "Custom orders for businesses", pl: "Zamówienia niestandardowe dla firm" },
    sub: {
      en: "Magnets for clinics, agencies, restaurants and events; branded tote bags; creative kits for schools and parties. Tell us the quantity and we will prepare a tailored quote.",
      pl: "Magnesy dla klinik, agencji, restauracji i wydarzeń; torby z logo; zestawy kreatywne dla szkół i imprez. Podaj nam ilość, a przygotujemy indywidualną wycenę.",
    },
    successMsg: {
      en: "Thank you — your quote request was saved.",
      pl: "Dziękujemy — Twoje zapytanie zostało zapisane.",
    },
    companyName: { en: "Company name", pl: "Nazwa firmy" },
    nip: { en: "NIP", pl: "NIP" },
    contactPerson: { en: "Contact person", pl: "Osoba kontaktowa" },
    emailPlaceholder: { en: "Email", pl: "E-mail" },
    phone: { en: "Phone", pl: "Telefon" },
    selectProduct: { en: "Select product", pl: "Wybierz produkt" },
    products: {
      businessMagnets: { en: "Business magnets", pl: "Magnesy firmowe" },
      photoMagnets: { en: "Photo magnets", pl: "Magnesy ze zdjęciem" },
      toteBags: { en: "Tote bags", pl: "Torby" },
      creativeKits: { en: "Creative kits", pl: "Zestawy kreatywne" },
    },
    quantity: { en: "Quantity", pl: "Ilość" },
    deadline: { en: "Deadline / event date", pl: "Termin / data wydarzenia" },
    message: { en: "Tell us what you need", pl: "Opisz, czego potrzebujesz" },
    submit: { en: "REQUEST A QUOTE", pl: "WYŚLIJ ZAPYTANIE" },
  },

  // ── Static — About ────────────────────────────────────────────────────────
  about: {
    seoTitle: { en: "About Us", pl: "O Nas" },
    seoDesc: {
      en: "MIMI Print Studio — a small Polish personalized-gifts brand creating custom magnets, tote bags and creative kits for meaningful moments.",
      pl: "MIMI Print Studio — mała polska marka upominków personalizowanych, tworząca magnesy, torby i zestawy kreatywne na wyjątkowe chwile.",
    },
    heading: { en: "About MIMI Print Studio", pl: "O MIMI Print Studio" },
    p1: {
      en: "MIMI Print Studio is a small Polish personalized-gifts brand built around thoughtful design and meaningful moments. We create custom magnets, tote bags and creative kits for individuals, families and businesses.",
      pl: "MIMI Print Studio to mała polska marka upominków spersonalizowanych, zbudowana wokół przemyślanego designu i wyjątkowych chwil. Tworzymy magnesy, torby i zestawy kreatywne dla osób prywatnych, rodzin i firm.",
    },
    p2: {
      en: "Every product is made with care. Whether it's a wedding favour, a memorial keepsake or a branded giveaway — we make it personal.",
      pl: "Każdy produkt tworzymy z troską. Czy to upominek weselny, pamiątka pamięci czy firmowy gadżet — robimy to personalnie.",
    },
  },

  // ── Static — Contact ──────────────────────────────────────────────────────
  contact: {
    topicLabel: { en: "Topic", pl: "Temat" }, orderLabel: { en: "Order (optional)", pl: "Zamówienie (opcjonalnie)" }, noOrder: { en: "General inquiry (no order)", pl: "Zapytanie ogólne (bez zamówienia)" }, generalTopic: { en: "General inquiry", pl: "Zapytanie ogólne" }, preSale: { en: "Pre-sale", pl: "Przedsprzedaż" }, shipping: { en: "Shipping", pl: "Wysyłka" }, delivery: { en: "Delivery", pl: "Dostawa" }, payment: { en: "Payment", pl: "Płatność" }, returnTopic: { en: "Return", pl: "Zwrot" }, refund: { en: "Refund status", pl: "Status zwrotu pieniędzy" }, viewMessages: { en: "View messages", pl: "Zobacz wiadomości" }, messagesTitle: { en: "Messages", pl: "Wiadomości" }, noMessages: { en: "No messages yet.", pl: "Brak wiadomości." }, replyPlaceholder: { en: "Write a reply…", pl: "Napisz odpowiedź…" },
    seoTitle: { en: "Contact", pl: "Kontakt" },
    seoDesc: {
      en: "Get in touch with MIMI Print Studio. Questions about your order, bulk quotes or custom printing — we're here to help.",
      pl: "Skontaktuj się z MIMI Print Studio. Pytania o zamówienie, wyceny hurtowe lub druk niestandardowy — jesteśmy tu, by pomóc.",
    },
    heading: { en: "Contact", pl: "Kontakt" },
    sub: {
      en: "Have a question about your order, need a custom quote, or just want to say hello? We'd love to hear from you.",
      pl: "Masz pytanie dotyczące zamówienia, potrzebujesz indywidualnej wyceny lub chcesz się przywitać? Chętnie porozmawiamy.",
    },
    emailLabel: { en: "Email", pl: "E-mail" },
    websiteLabel: { en: "Website", pl: "Strona internetowa" },
    socialTitle: { en: "Find us on social media", pl: "Znajdź nas w mediach społecznościowych" },
    comingSoon: { en: "Coming soon", pl: "Wkrótce" },
    responseLabel: { en: "Response time", pl: "Czas odpowiedzi" },
    responseValue: { en: "within 1 business day", pl: "w ciągu 1 dnia roboczego" },
    basedIn: { en: "Based in", pl: "Siedziba" },
    basedInValue: { en: "Poland", pl: "Polska" },
    operatorTitle: { en: "Shop operator", pl: "Operator sklepu" },
    operatorDetails: { en: "[Legal business name] · [Registered address] · NIP: [to be added] · REGON: [to be added] · Phone: [to be added]", pl: "[Pełna nazwa firmy] · [Adres siedziby] · NIP: [do uzupełnienia] · REGON: [do uzupełnienia] · Telefon: [do uzupełnienia]" },
    bulkNote: {
      en: "For bulk orders and business enquiries, use the",
      pl: "W sprawie zamówień hurtowych i zapytań firmowych skorzystaj z",
    },
    bulkLink: { en: "bulk quote form", pl: "formularza wyceny hurtowej" },
    messageTitle: { en: "Contact us", pl: "Skontaktuj się z nami" },
    messagePlaceholder: { en: "How can we help?", pl: "Jak możemy pomóc?" },
    sendMessage: { en: "Send message", pl: "Wyślij wiadomość" },
    conversationHistory: { en: "Conversation history", pl: "Historia rozmów" },
    backToMessages: { en: "Back to all messages", pl: "Wróć do wszystkich wiadomości" },
    messageOrder: { en: "Message us about this order", pl: "Napisz do nas w sprawie tego zamówienia" },
    viewConversation: { en: "View conversation", pl: "Zobacz rozmowę" },
    retryMessages: { en: "Try again", pl: "Spróbuj ponownie" },
    loadingMessages: { en: "Loading messages…", pl: "Ładowanie wiadomości…" },
    conversationNotFound: { en: "This conversation was not found.", pl: "Nie znaleziono tej rozmowy." },
    conversationClosed: { en: "This conversation is closed.", pl: "Ta rozmowa jest zamknięta." },
    conversationOpen: { en: "Open", pl: "Otwarta" },
    closedLabel: { en: "Closed", pl: "Zamknięta" },
    senderYou: { en: "You", pl: "Ty" },
    senderStudio: { en: "MIMI Print Studio", pl: "MIMI Print Studio" },
    sendingMessage: { en: "Sending…", pl: "Wysyłanie…" },
    signInToMessage: { en: "Sign in to send a message and keep a conversation history.", pl: "Zaloguj się, aby wysłać wiadomość i zachować historię rozmowy." },
    messageSent: { en: "Message sent.", pl: "Wiadomość wysłana." },
  },

  // ── Static — Privacy Policy ───────────────────────────────────────────────
  privacy: {
    title: { en: "Privacy Policy", pl: "Polityka Prywatności" },
    intro: {
      en: 'Last updated: September 2026. This policy explains what personal data MIMI Print Studio ("we", "us") collects, why we collect it, and your rights under the GDPR.',
      pl: 'Ostatnia aktualizacja: wrzesień 2026. Niniejsza polityka wyjaśnia, jakie dane osobowe zbiera MIMI Print Studio ("my"), dlaczego je zbieramy i jakie prawa przysługują Ci na podstawie RODO.',
    },
    s1title: { en: "1. Who we are", pl: "1. Kim jesteśmy" },
    s1p1: {
      en: "MIMI Print Studio is a personalized printing business operating in Poland. We are the data controller for personal data collected through this website.",
      pl: "MIMI Print Studio to firma zajmująca się personalizowanym drukiem, działająca w Polsce. Jesteśmy administratorem danych osobowych zbieranych za pośrednictwem tej strony.",
    },
    s1contact: { en: "Contact", pl: "Kontakt" },
    s2title: { en: "2. What data we collect", pl: "2. Jakie dane zbieramy" },
    s2intro: { en: "We collect the following personal data:", pl: "Zbieramy następujące dane osobowe:" },
    s2items: {
      en: [
        "Name and email address (when you register or place an order)",
        "Shipping address (when you place an order)",
        "Order history and payment status",
        "Design files you upload for custom orders",
        "IP address and browser information (collected automatically)",
      ],
      pl: [
        "Imię i adres e-mail (przy rejestracji lub złożeniu zamówienia)",
        "Adres dostawy (przy złożeniu zamówienia)",
        "Historia zamówień i status płatności",
        "Pliki projektów przesłane do zamówień niestandardowych",
        "Adres IP i informacje o przeglądarce (zbierane automatycznie)",
      ],
    },
    s2stripe: {
      en: "We do not store payment card numbers or CVV codes. All payment processing is handled by Stripe, who are an independent data controller.",
      pl: "Nie przechowujemy numerów kart płatniczych ani kodów CVV. Wszystkie płatności obsługuje Stripe jako niezależny administrator danych.",
    },
    s3title: { en: "3. Why we collect it (legal basis)", pl: "3. Dlaczego zbieramy dane (podstawa prawna)" },
    s3items: {
      en: [
        ["Contract performance", "to process and deliver your order"],
        ["Legal obligation", "to comply with tax and accounting laws"],
        ["Legitimate interest", "to improve our service and prevent fraud"],
      ],
      pl: [
        ["Wykonanie umowy", "przetwarzanie i realizacja zamówienia"],
        ["Obowiązek prawny", "spełnienie wymogów prawa podatkowego i rachunkowości"],
        ["Uzasadniony interes", "doskonalenie usług i zapobieganie nadużyciom"],
      ],
    },
    s4title: { en: "4. How long we keep it", pl: "4. Jak długo przechowujemy dane" },
    s4items: {
      en: [
        "Order data: 5 years (required by Polish tax law)",
        "Account data: until you delete your account",
        "Design uploads: 90 days after order completion",
      ],
      pl: [
        "Dane zamówień: 5 lat (wymagane przez polskie prawo podatkowe)",
        "Dane konta: do momentu usunięcia konta",
        "Przesłane projekty: 90 dni po realizacji zamówienia",
      ],
    },
    s5title: { en: "5. Who we share it with", pl: "5. Komu udostępniamy dane" },
    s5items: {
      en: [
        ["Stripe", "payment processing"],
        ["Clerk", "authentication and account management"],
        ["MongoDB Atlas", "database hosting (EU region)"],
        ["Cloudinary", "image storage"],
        [null, "Shipping carriers — to deliver your order"],
      ],
      pl: [
        ["Stripe", "obsługa płatności"],
        ["Clerk", "uwierzytelnianie i zarządzanie kontem"],
        ["MongoDB Atlas", "hosting bazy danych (region UE)"],
        ["Cloudinary", "przechowywanie obrazów"],
        [null, "Firmy kurierskie — w celu dostarczenia zamówienia"],
      ],
    },
    s5noSell: { en: "We do not sell your personal data to third parties.", pl: "Nie sprzedajemy Twoich danych osobowych podmiotom trzecim." },
    s6title: { en: "6. Your rights (GDPR)", pl: "6. Twoje prawa (RODO)" },
    s6intro: { en: "Under the GDPR you have the right to:", pl: "Na podstawie RODO masz prawo do:" },
    s6items: {
      en: [
        "Access the personal data we hold about you",
        "Correct inaccurate data",
        'Request deletion of your data ("right to be forgotten")',
        "Object to or restrict processing",
        "Data portability",
        "Lodge a complaint with the Polish DPA (UODO):",
      ],
      pl: [
        "Dostępu do swoich danych osobowych",
        "Sprostowania nieprawidłowych danych",
        'Żądania usunięcia danych ("prawo do bycia zapomnianym")',
        "Sprzeciwu wobec przetwarzania lub jego ograniczenia",
        "Przenoszenia danych",
        "Wniesienia skargi do Prezesa UODO:",
      ],
    },
    s6contact: {
      en: "To exercise your rights, contact us at",
      pl: "Aby skorzystać ze swoich praw, skontaktuj się z nami pod adresem",
    },
  },

  // ── Static — Terms & Conditions ───────────────────────────────────────────
  terms: {
    title: { en: "Terms & Conditions", pl: "Regulamin" },
    intro: {
      en: 'Last updated: September 2026. These terms govern purchases made through the MIMI Print Studio website.',
      pl: 'Ostatnia aktualizacja: wrzesień 2026. Niniejszy regulamin reguluje zakupy dokonywane za pośrednictwem strony internetowej MIMI Print Studio.',
    },
    s1title: { en: "1. About us", pl: "1. O nas" },
    s1p: {
      en: "MIMI Print Studio is a personalized printing business based in Poland.",
      pl: "MIMI Print Studio to firma zajmująca się personalizowanym drukiem, z siedzibą w Polsce.",
    },
    s2title: { en: "2. Orders and contract", pl: "2. Zamówienia i umowa" },
    s2p: {
      en: "By placing an order you make an offer to purchase. The contract is formed when we send you an order confirmation email. We reserve the right to refuse or cancel orders at our discretion (e.g. if a product is unavailable or a pricing error occurred).",
      pl: "Składając zamówienie, składasz ofertę zakupu. Umowa zostaje zawarta z chwilą przesłania przez nas e-maila potwierdzającego zamówienie. Zastrzegamy sobie prawo do odmowy lub anulowania zamówień według własnego uznania (np. w przypadku niedostępności produktu lub błędu cenowego).",
    },
    s3title: { en: "3. Prices and payment", pl: "3. Ceny i płatności" },
    s3items: {
      en: [
        "All prices are in Polish Złoty (PLN) and include VAT where applicable",
        "Payment is processed securely by Stripe",
        "We accept Visa, Mastercard, BLIK, Przelewy24 and other methods shown at checkout",
        "Your card is charged at the time of ordering",
      ],
      pl: [
        "Wszystkie ceny podane są w złotych polskich (PLN) i zawierają VAT tam, gdzie ma to zastosowanie",
        "Płatności są bezpiecznie obsługiwane przez Stripe",
        "Przyjmujemy Visa, Mastercard, BLIK, Przelewy24 i inne metody dostępne przy kasie",
        "Karta jest obciążana w momencie składania zamówienia",
      ],
    },
    s4title: { en: "4. Shipping and delivery", pl: "4. Wysyłka i dostawa" },
    s4items: {
      en: [
        "We ship within Poland and selected EU countries",
        "Estimated delivery time: 3–7 business days after production",
        "Production time for custom orders: 1–3 business days",
        "Free shipping on orders over 150 PLN",
      ],
      pl: [
        "Wysyłamy na terenie Polski i wybranych krajów UE",
        "Szacowany czas dostawy: 3–7 dni roboczych po produkcji",
        "Czas produkcji zamówień niestandardowych: 1–3 dni robocze",
        "Darmowa wysyłka przy zamówieniach powyżej 150 PLN",
      ],
    },
    s4note: {
      en: "Delivery times are estimates and may vary. We are not responsible for delays caused by the courier or customs.",
      pl: "Czasy dostawy są szacunkowe i mogą się różnić. Nie ponosimy odpowiedzialności za opóźnienia spowodowane przez kuriera lub odprawę celną.",
    },
    s5title: { en: "5. Custom and personalized products", pl: "5. Produkty na zamówienie i spersonalizowane" },
    s5p1: {
      en: "Products made to your personal specification (with your uploaded design or custom text) are exempt from the standard 14-day return right under Polish consumer law (Art. 38(3) of the Consumer Rights Act), unless the product is defective.",
      pl: "Produkty wykonane według Twoich indywidualnych wskazówek (z przesłanym projektem lub własnym tekstem) są wyłączone ze standardowego 14-dniowego prawa do zwrotu na podstawie polskiego prawa konsumenckiego (art. 38 ust. 3 ustawy o prawach konsumenta), chyba że produkt jest wadliwy.",
    },
    s5p2: {
      en: "Please review your design carefully before ordering. We are not responsible for errors in designs you submit.",
      pl: "Prosimy o staranne sprawdzenie projektu przed złożeniem zamówienia. Nie ponosimy odpowiedzialności za błędy w przesłanych przez Ciebie projektach.",
    },
    s6title: { en: "6. Returns and cancellations", pl: "6. Zwroty i anulowania" },
    s6p1: {
      en: "For non-personalized products, you have the right to withdraw from the contract within 14 days of receiving the goods, without giving any reason (EU Consumer Rights Directive).",
      pl: "W przypadku produktów niespersonalizowanych masz prawo do odstąpienia od umowy w ciągu 14 dni od otrzymania towaru, bez podawania przyczyny (dyrektywa UE o prawach konsumentów).",
    },
    s6p2: {
      en: "To exercise this right, contact us at",
      pl: "Aby skorzystać z tego prawa, skontaktuj się z nami pod adresem",
    },
    s6p2b: {
      en: "within 14 days of delivery. Return shipping costs are borne by the customer unless the product is defective.",
      pl: "w ciągu 14 dni od dostawy. Koszty zwrotu ponosi klient, chyba że produkt jest wadliwy.",
    },
    s7title: { en: "7. Defective products", pl: "7. Produkty wadliwe" },
    s7p: {
      en: "If you receive a defective or incorrect product, contact us within 14 days with a photo of the issue. We will replace the product or issue a full refund at no cost to you.",
      pl: "Jeśli otrzymasz wadliwy lub nieprawidłowy produkt, skontaktuj się z nami w ciągu 14 dni, dołączając zdjęcie problemu. Wymienimy produkt lub zwrócimy pełną kwotę bez żadnych kosztów dla Ciebie.",
    },
    s8title: { en: "8. Intellectual property", pl: "8. Własność intelektualna" },
    s8p: {
      en: "By uploading a design you confirm you own the rights to it or have permission to use it. You grant us a limited licence to reproduce it solely for fulfilling your order. We are not responsible for copyright infringement in designs you submit.",
      pl: "Przesyłając projekt, potwierdzasz, że posiadasz do niego prawa lub masz pozwolenie na jego wykorzystanie. Udzielasz nam ograniczonej licencji na jego reprodukcję wyłącznie w celu realizacji zamówienia. Nie ponosimy odpowiedzialności za naruszenia praw autorskich w przesłanych projektach.",
    },
    s9title: { en: "9. Governing law", pl: "9. Prawo właściwe" },
    s9p: {
      en: "These terms are governed by Polish law. Any disputes will be subject to the jurisdiction of Polish courts. EU consumers may also use the Online Dispute Resolution platform:",
      pl: "Niniejszy regulamin podlega prawu polskiemu. Wszelkie spory podlegają jurysdykcji polskich sądów. Konsumenci z UE mogą skorzystać z platformy internetowego rozstrzygania sporów:",
    },
  },

  // ── Static — Returns ──────────────────────────────────────────────────────
  returns: {
    title: { en: "Returns & Refunds", pl: "Zwroty i Reklamacje" },
    intro: {
      en: "We want you to be happy with your order. Here's everything you need to know about returns, refunds and complaints.",
      pl: "Chcemy, abyś był zadowolony ze swojego zamówienia. Oto wszystko, co musisz wiedzieć o zwrotach, refundacjach i reklamacjach.",
    },
    s1title: { en: "Standard (non-personalized) products", pl: "Produkty standardowe (niespersonalizowane)" },
    s1p1: {
      en: "You have 14 days from the date of delivery to return any non-personalized product for any reason. The product must be unused and in its original condition.",
      pl: "Masz 14 dni od daty dostawy na zwrot dowolnego niespersonalizowanego produktu z dowolnego powodu. Produkt musi być nieużywany i w oryginalnym stanie.",
    },
    s1p2: {
      en: "To start a return, email us at",
      pl: "Aby rozpocząć zwrot, napisz do nas na adres",
    },
    s1p2b: {
      en: "with your order number. We will provide return instructions within 2 business days.",
      pl: "podając numer zamówienia. Wyślemy instrukcje zwrotu w ciągu 2 dni roboczych.",
    },
    s1p3: {
      en: "Return shipping costs are the customer's responsibility unless the product is defective.",
      pl: "Koszty zwrotu ponosi klient, chyba że produkt jest wadliwy.",
    },
    s1p4: { en: "Refunds are processed within 14 days of receiving the returned item.", pl: "Zwroty są przetwarzane w ciągu 14 dni od otrzymania zwróconego towaru." },
    s2title: { en: "Personalized and custom products", pl: "Produkty spersonalizowane i na zamówienie" },
    s2p1: {
      en: "Products made to your personal specification (custom text, uploaded design) cannot be returned unless they are defective or incorrect, as permitted by Polish consumer law.",
      pl: "Produkty wykonane według Twoich indywidualnych wskazówek (własny tekst, przesłany projekt) nie mogą być zwrócone, chyba że są wadliwe lub nieprawidłowe, zgodnie z polskim prawem konsumenckim.",
    },
    s2p2: { en: "Please double-check your design and details before placing your order.", pl: "Prosimy o staranne sprawdzenie projektu i szczegółów przed złożeniem zamówienia." },
    s3title: { en: "Defective or incorrect items", pl: "Wadliwe lub nieprawidłowe przedmioty" },
    s3intro: { en: "If your order arrives damaged, defective, or different from what you ordered:", pl: "Jeśli zamówienie dotrze uszkodzone, wadliwe lub niezgodne z tym, co zamówiłeś:" },
    s3items: {
      en: [
        "Contact us within 14 days of receiving the order",
        "Include your order number and a clear photo of the issue",
        "We will send a replacement or issue a full refund — your choice",
        "You do not need to return the defective item",
      ],
      pl: [
        "Skontaktuj się z nami w ciągu 14 dni od otrzymania zamówienia",
        "Podaj numer zamówienia i dołącz wyraźne zdjęcie problemu",
        "Wyślemy zamiennik lub zwrócimy pełną kwotę — Twój wybór",
        "Nie musisz zwracać wadliwego przedmiotu",
      ],
    },
    s4title: { en: "Refund processing", pl: "Przetwarzanie zwrotów" },
    s4p: {
      en: "Refunds are issued to the original payment method within 5–14 business days, depending on your bank or card provider.",
      pl: "Zwroty są przekazywane na pierwotną metodę płatności w ciągu 5–14 dni roboczych, w zależności od banku lub dostawcy karty.",
    },
  },

  // ── Static — Shipping ─────────────────────────────────────────────────────
  shipping: {
    title: { en: "Shipping & Delivery", pl: "Wysyłka i Dostawa" },
    s1title: { en: "Processing time", pl: "Czas realizacji" },
    s1p: {
      en: "Custom orders are produced within 1–3 business days after payment confirmation. Standard (non-personalized) items are dispatched within 1 business day.",
      pl: "Zamówienia niestandardowe są produkowane w ciągu 1–3 dni roboczych po potwierdzeniu płatności. Standardowe (niespersonalizowane) artykuły są wysyłane w ciągu 1 dnia roboczego.",
    },
    s2title: { en: "Delivery times (estimate)", pl: "Czas dostawy (szacunkowy)" },
    s2poland: { en: "Poland:", pl: "Polska:" },
    s2polandVal: { en: "2–4 business days", pl: "2–4 dni robocze" },
    s2eu: { en: "EU countries:", pl: "Kraje UE:" },
    s2euVal: { en: "5–10 business days", pl: "5–10 dni roboczych" },
    s2note: {
      en: "These are estimates. Actual delivery may vary due to courier delays or busy periods.",
      pl: "Są to wartości szacunkowe. Rzeczywisty czas dostawy może się różnić ze względu na opóźnienia kurierskie lub okresy wzmożonego ruchu.",
    },
    s3title: { en: "Shipping costs", pl: "Koszty wysyłki" },
    s3item1: { en: "Orders under 150 PLN: 12.99 PLN", pl: "Zamówienia poniżej 150 PLN: 12,99 PLN" },
    s3item2: { en: "Orders 150 PLN and above: Free shipping", pl: "Zamówienia od 150 PLN: darmowa wysyłka" },
    s4title: { en: "Tracking", pl: "Śledzenie przesyłki" },
    s4p: {
      en: "Once your order is shipped, you will receive a tracking number by email. You can use it to track your parcel on the courier's website.",
      pl: "Po wysłaniu zamówienia otrzymasz e-mailem numer śledzenia przesyłki. Możesz go użyć do śledzenia paczki na stronie kuriera.",
    },
    s5title: { en: "Issues with delivery", pl: "Problemy z dostawą" },
    s5p: {
      en: "If your parcel is lost or significantly delayed, contact us at",
      pl: "Jeśli paczka zaginęła lub jest znacznie opóźniona, skontaktuj się z nami pod adresem",
    },
    s5p2: {
      en: "and we will investigate with the courier.",
      pl: "a my wyjaśnimy sprawę z kurierem.",
    },
  },
  cookies: {
    title: { en: "Cookie Policy", pl: "Polityka plików cookies" },
    intro: { en: "This policy explains how MIMI Print Studio uses cookies and similar technologies on this website. It applies to visitors in the European Union, including Poland.", pl: "Niniejsza polityka wyjaśnia, jak MIMI Print Studio wykorzystuje pliki cookies i podobne technologie w tym serwisie. Dotyczy osób odwiedzających stronę w Unii Europejskiej, w tym w Polsce." },
    necessaryTitle: { en: "Necessary technologies", pl: "Niezbędne technologie" },
    necessary: { en: "Authentication and security cookies supplied by Clerk keep signed-in sessions secure. They are necessary for account access, checkout, and admin access.", pl: "Pliki cookies uwierzytelniające i bezpieczeństwa dostarczane przez Clerk zabezpieczają zalogowaną sesję. Są niezbędne do korzystania z konta, składania zamówień i panelu administratora." },
    localTitle: { en: "Local storage", pl: "Pamięć lokalna" },
    local: { en: "The shop stores cart contents in your browser's local storage and stores your language choice under mimi-lang. Local storage is not a cookie and can be cleared in your browser settings.", pl: "Sklep zapisuje zawartość koszyka w pamięci lokalnej przeglądarki oraz wybrany język pod kluczem mimi-lang. Pamięć lokalna nie jest plikiem cookie i można ją usunąć w ustawieniach przeglądarki." },
    noAdsTitle: { en: "No advertising or analytics cookies", pl: "Brak cookies reklamowych i analitycznych" },
    noAds: { en: "We do not currently use advertising, profiling, or analytics cookies. If this changes, we will update this policy and request consent before using non-essential technologies where required by EU and Polish law.", pl: "Obecnie nie używamy reklamowych plików cookies, profilowania ani cookies analitycznych. Jeśli to się zmieni, zaktualizujemy tę politykę i w razie wymogu prawa uzyskamy zgodę przed użyciem technologii niekoniecznych." },
    rightsTitle: { en: "Your choices and rights", pl: "Twoje wybory i prawa" },
    rights: { en: "You can block or delete cookies in your browser. Blocking necessary authentication cookies may prevent login, checkout, or admin features from working. Contact us at", pl: "Możesz zablokować lub usunąć pliki cookies w przeglądarce. Zablokowanie niezbędnych cookies może uniemożliwić logowanie, zamówienia lub panel administratora. Skontaktuj się z nami pod adresem" },
    updated: { en: "Last updated: September 2026.", pl: "Ostatnia aktualizacja: wrzesień 2026." },
    banner: { en: "We use necessary cookies for secure sign-in and site functionality.", pl: "Używamy niezbędnych plików cookies do bezpiecznego logowania i działania serwisu." },
    learnMore: { en: "Learn more", pl: "Dowiedz się więcej" },
    accept: { en: "OK", pl: "OK" },
  },
} as const;

export default t;
