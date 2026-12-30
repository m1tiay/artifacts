const main = (config) => {
  // Группа Gemini — узлы из подписки для ручного выбора.
  const geminiNodes = [
    "🇦🇹 Austria",
    "🇨🇿 Czech Republic | Gemini",
    "🇧🇬 Bulgaria | Gemini",
    "🇹🇷Turkey | Gemini",
    "🇨🇦 Canada",
    "🇷🇴Romania",
    "🇮🇳 India",
  ].filter((name) => config.proxies?.some((proxy) => proxy.name === name));
  if (geminiNodes.length) {
    config["proxy-groups"] ??= [];
    config["proxy-groups"].push({
      name: "Gemini",
      type: "select",
      proxies: geminiNodes,
    });
  }

  // Правила проверяются сверху вниз: первое совпадение определяет маршрут.
  config.rules = [
  // Gemini — отдельный VPN-выход с ручным выбором. Без подходящих узлов действуют обычные правила ниже.
  ...(geminiNodes.length ? ["GEOSITE,google-gemini,Gemini"] : []),

  // ChatGPT, Codex и Skydive — через Remnawave до общих DIRECT. Исключение — правило Gemini выше.
  "PROCESS-NAME,ChatGPT.exe,→ Remnawave",
  "PROCESS-NAME,codex.exe,→ Remnawave",
  "PROCESS-NAME,Skydive.exe,→ Remnawave",

  // Steam WebHelper — CSNades и CSRep через VPN, остальное напрямую. Gemini проверяется раньше.
  "AND,((PROCESS-NAME,steamwebhelper.exe),(DOMAIN-SUFFIX,csnades.gg)),→ Remnawave",
  "AND,((PROCESS-NAME,steamwebhelper.exe),(DOMAIN-SUFFIX,csrep.gg)),→ Remnawave",
  "PROCESS-NAME,steamwebhelper.exe,DIRECT",

  // Сервисы проверки IP — через VPN до российских DIRECT. Для Steam WebHelper действует его блок выше.
  "DOMAIN-SUFFIX,check-host.net,→ Remnawave",
  "DOMAIN-SUFFIX,ip-api.com,→ Remnawave",
  "DOMAIN-SUFFIX,ipapi.co,→ Remnawave",
  "DOMAIN-SUFFIX,ipwho.is,→ Remnawave",

  // PulseSync и поддомены — через VPN до российских DIRECT. Для Steam WebHelper действует его блок выше.
  "DOMAIN-SUFFIX,pulsesync.dev,→ Remnawave",
  
  // Российские сайты, госресурсы и медиа — напрямую, если выше уже не выбран маршрут.
  "GEOSITE,category-gov-ru,DIRECT",
  "GEOSITE,category-media-ru,DIRECT",
  "GEOSITE,category-ru,DIRECT",

  // Отдельные домены — напрямую, если выше уже не выбран маршрут.
  "DOMAIN-KEYWORD,cybershoke,DIRECT",
  "DOMAIN-SUFFIX,netcraze.io,DIRECT",
  "DOMAIN-KEYWORD,porno365,DIRECT",
  "DOMAIN-KEYWORD,vidb365,DIRECT",
  "DOMAIN-KEYWORD,vidd365,DIRECT",
  "DOMAIN-KEYWORD,vide365,DIRECT",

  // FACEIT и голосовые серверы 4netplayers — напрямую, если выше не выбран маршрут. Allstar не исключён из VPN и следует общим правилам.
  "DOMAIN-SUFFIX,4netplayers.com,DIRECT",
  "GEOSITE,faceit,DIRECT",

  // Приложения и утилиты — через VPN по процессу после доменных исключений выше.
  "PROCESS-NAME,BaldBeardedBuilder.WeatherExtension.exe,→ Remnawave",
  "PROCESS-NAME,BetterDiscord.exe,→ Remnawave",
  "PROCESS-NAME,Blitz.exe,→ Remnawave",
  "PROCESS-NAME,chatterino.exe,→ Remnawave",
  "PROCESS-NAME,copilotapp.exe,→ Remnawave",
  "PROCESS-NAME,Cyberpunk2077.exe,→ Remnawave",
  "PROCESS-NAME,lghub_agent.exe,→ Remnawave",
  "PROCESS-NAME,lghub_updater.exe,→ Remnawave",
  "PROCESS-NAME,lghub.exe,→ Remnawave",
  "PROCESS-NAME,NVIDIA App.exe,→ Remnawave",
  "PROCESS-NAME,SignalRgb.exe,→ Remnawave",
  "PROCESS-NAME,TaskBarHero.exe,→ Remnawave",
  "PROCESS-NAME,windhawk.exe,→ Remnawave",
  "PROCESS-NAME,winget.exe,→ Remnawave",
  "PROCESS-NAME,WinStore.App.exe,→ Remnawave",
  "PROCESS-NAME,wt.exe,→ Remnawave",

  // Браузеры и тесты скорости — через VPN после исключений выше, включая Gemini и DIRECT.
  "PROCESS-NAME,chrome.exe,→ Remnawave",
  "PROCESS-NAME,msedge.exe,→ Remnawave",
  "PROCESS-NAME,speedtest.exe,→ Remnawave",

  // Discord и Telegram — через VPN после исключений выше. Update.exe — только из папки Discord.
  "PROCESS-NAME,discord.exe,→ Remnawave",
  "PROCESS-NAME,Telegram.exe,→ Remnawave",
  "PROCESS-PATH-REGEX,(?i)[\\\\/]AppData[\\\\/]Local[\\\\/]Discord[\\\\/]Update\\.exe$,→ Remnawave",

  // Сервисы — через VPN по домену, если правила выше ещё не выбрали маршрут.
  "GEOSITE,anthropic,→ Remnawave",
  "GEOSITE,discord,→ Remnawave",
  "GEOSITE,facebook,→ Remnawave",
  "GEOSITE,google,→ Remnawave",
  "GEOSITE,gigabyte,→ Remnawave",
  "GEOSITE,instagram,→ Remnawave",
  "GEOSITE,netflix,→ Remnawave",
  "GEOSITE,openai,→ Remnawave",
  "GEOSITE,spotify,→ Remnawave",
  "GEOSITE,telegram,→ Remnawave",
  "GEOSITE,tiktok,→ Remnawave",
  "GEOSITE,twitch,→ Remnawave",
  "GEOSITE,twitter,→ Remnawave",
  "GEOSITE,whatsapp,→ Remnawave",
  "GEOSITE,youtube,→ Remnawave",

  // Подсети Telegram — через VPN, если IP уже известен и выше нет совпадения.
  "GEOIP,telegram,→ Remnawave,no-resolve"

  // По умолчанию — напрямую, если ни одно правило выше не подошло.
].concat(["MATCH,DIRECT"]);
  return config;
};
