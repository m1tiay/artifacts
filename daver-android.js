const main = (config) => {
  // Основная группа прокси из подписки Remnawave.
  const VPN = "→ Remnawave";
  const groups = config["proxy-groups"] ?? [];
  // Проверка: не создаём правила с несуществующей группой.
  if (!groups.some(g => g.name === VPN)) {
    throw new Error("Не найдена группа " + VPN);
  }

  // Gemini — отдельный VPN-выход с ручным выбором доступных узлов.
  // В группу попадают только серверы, реально присутствующие в подписке.
  const geminiNodes = [
    "🇦🇹 Austria", "🇨🇿 Czech Republic | Gemini",
    "🇧🇬 Bulgaria | Gemini", "🇹🇷Turkey | Gemini",
    "🇨🇦 Canada", "🇷🇴Romania", "🇮🇳 India",
  ].filter(name => config.proxies?.some(p => p.name === name));

  // Создаём группу Gemini, если есть подходящие узлы и группа ещё не существует.
  if (geminiNodes.length && !groups.some(g => g.name === "Gemini")) {
    groups.push({name: "Gemini", type: "select", proxies: geminiNodes});
  }
  config["proxy-groups"] = groups;

  // Правила проверяются сверху вниз до первого совпадения.
  // Белый список приложений настраивается отдельно в FlClashX.
  config.rules = [
    // Gemini — приоритетный маршрут; без отдельной группы действует общий VPN.
    ...(groups.some(g => g.name === "Gemini") ? ["GEOSITE,google-gemini,Gemini"] : []),

    // Российские сайты, государственные ресурсы и медиа — напрямую.
    "GEOSITE,category-gov-ru,DIRECT",
    "GEOSITE,category-media-ru,DIRECT",
    "GEOSITE,category-ru,DIRECT",

    // Дополнительные доменные исключения из правил ПК — напрямую.
    "DOMAIN-KEYWORD,cybershoke,DIRECT",
    "DOMAIN-SUFFIX,netcraze.io,DIRECT",
    "DOMAIN-KEYWORD,porno365,DIRECT",
    "DOMAIN-KEYWORD,vidb365,DIRECT",
    "DOMAIN-KEYWORD,vidd365,DIRECT",
    "DOMAIN-KEYWORD,vide365,DIRECT",

    // FACEIT и голосовые серверы 4netplayers — напрямую.
    "DOMAIN-SUFFIX,4netplayers.com,DIRECT",
    "GEOSITE,faceit,DIRECT",

    // Остальной трафик приложений из белого списка — через VPN.
    // Приложения вне списка идут напрямую, минуя этот скрипт.
    "MATCH," + VPN
  ];
  return config;
};
