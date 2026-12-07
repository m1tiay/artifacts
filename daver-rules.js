const main = (config) => {
  // Создаём группу Gemini, только если в подписке есть австрийский узел.
  const geminiNode = "🇦🇹 Austria";
  const hasGeminiNode = config.proxies?.some((proxy) => proxy.name === geminiNode);
  if (hasGeminiNode) {
    config["proxy-groups"] ??= [];
    config["proxy-groups"].push({ name: "Gemini", type: "select", proxies: [geminiNode] });
  }

  config.rules = [
  // Gemini — через австрийский узел из подписки
  ...(hasGeminiNode ? ["GEOSITE,google-gemini,Gemini"] : []),

  // ChatGPT и Codex — весь трафик этих процессов через VPN
  "PROCESS-NAME,ChatGPT.exe,→ Remnawave",
  "PROCESS-NAME,codex.exe,→ Remnawave",

  // Steam WebHelper — через VPN только CSNades и CSRep, остальные соединения процесса напрямую
  "AND,((PROCESS-NAME,steamwebhelper.exe),(DOMAIN-SUFFIX,csnades.gg)),→ Remnawave",
  "AND,((PROCESS-NAME,steamwebhelper.exe),(DOMAIN-SUFFIX,csrep.gg)),→ Remnawave",
  "PROCESS-NAME,steamwebhelper.exe,DIRECT",

  // Проверка внешнего IP и маршрута — через VPN, перед российскими GeoSite
  "DOMAIN-SUFFIX,check-host.net,→ Remnawave",
  "DOMAIN-SUFFIX,ip-api.com,→ Remnawave",
  "DOMAIN-SUFFIX,ipapi.co,→ Remnawave",
  "DOMAIN-SUFFIX,ipwho.is,→ Remnawave",

  // PulseSync — сайт и поддомены через VPN
  "DOMAIN-SUFFIX,pulsesync.dev,→ Remnawave",
  
  // Российские сайты, госресурсы и медиа — напрямую
  "GEOSITE,category-gov-ru,DIRECT",
  "GEOSITE,category-media-ru,DIRECT",
  "GEOSITE,category-ru,DIRECT",

  // Отдельные сайты и доменные исключения — напрямую
  "DOMAIN-KEYWORD,cybershoke,DIRECT",
  "DOMAIN-SUFFIX,netcraze.io,DIRECT",
  "DOMAIN-KEYWORD,porno365,DIRECT",
  "DOMAIN-KEYWORD,vidb365,DIRECT",
  "DOMAIN-KEYWORD,vidd365,DIRECT",
  "DOMAIN-KEYWORD,vide365,DIRECT",

  // FACEIT и видеоповторы Allstar — напрямую
  "DOMAIN-SUFFIX,allstar.gg,DIRECT",
  "DOMAIN,api.prod.allstar.dev,DIRECT",
  "GEOSITE,faceit,DIRECT",

  // Отдельные приложения и утилиты — через VPN по имени процесса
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

  // Speedtest и браузеры — через VPN после исключений выше
  "PROCESS-NAME,chrome.exe,→ Remnawave",
  "PROCESS-NAME,msedge.exe,→ Remnawave",
  "PROCESS-NAME,speedtest.exe,→ Remnawave",

  // Мессенджеры — через VPN по процессу, включая обновлятор Discord
  "PROCESS-NAME,discord.exe,→ Remnawave",
  "PROCESS-NAME,Telegram.exe,→ Remnawave",
  "PROCESS-NAME,update.exe,→ Remnawave",

  // Домены сервисов — через VPN независимо от процесса, если выше правило не сработало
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

  // IP-адреса Telegram — через VPN без дополнительного DNS-запроса
  "GEOIP,telegram,→ Remnawave,no-resolve"

  // Остальной трафик — напрямую
].concat(["MATCH,DIRECT"]);
  return config;
};
