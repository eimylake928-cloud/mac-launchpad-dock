"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type AppItem = {
  name: string;
  icon?: string;
  custom?: string;
  folder?: "crossover" | "games";
};

const icon = (name: string, slug: string): AppItem => ({
  name,
  icon: `/app-icons/${slug}.png`,
});

const pageOne: AppItem[] = [
  icon("QQ", "qq"),
  icon("微信", "wechat"),
  icon("网易云音乐", "netease-music"),
  icon("百度网盘", "baidu-netdisk"),
  icon("夸克", "quark"),
  icon("哔哩哔哩", "bilibili"),
  icon("UU 加速器", "uu-booster"),
  icon("国际象棋", "chess"),
  icon("Terraria", "terraria"),
  icon("PlayCover", "playcover"),
  icon("Tencent Lemon Lite", "lemon"),
  icon("腾讯视频", "tencent-video"),
  icon("优酷", "youku"),
  { name: "CrossOver（其他）", folder: "crossover" },
  { name: "rednote", custom: "rednote" },
  { name: "不背单词", custom: "bbdc" },
  icon("WPS Office", "wps"),
  icon("哔哩哔哩 (Web)", "bilibili-web"),
  icon("ClassIn", "classin"),
  icon("鸣潮", "wuthering-waves"),
  icon("Stardew Valley", "stardew-valley"),
  icon("CrossOver", "crossover"),
  icon("EasyConnect", "easyconnect"),
  icon("爱思助手", "i4tools"),
  icon("YouTube", "youtube"),
  icon("豆包", "doubao"),
  icon("企业微信", "wxwork"),
  icon("Google Chrome", "chrome"),
  icon("Antigravity", "antigravity"),
  icon("Claude", "claude"),
  { name: "豆包浏览器", custom: "doubao-browser" },
  icon("Gemini", "gemini"),
  icon("ChatGPT Classic", "chatgpt-classic"),
  { name: "游戏", folder: "games" },
  icon("Obsidian", "obsidian"),
];

const pageTwo: AppItem[] = [
  icon("Safari", "safari"),
  icon("照片", "photos"),
  icon("信息", "messages"),
  icon("地图", "maps"),
  icon("FaceTime 通话", "facetime"),
  { name: "日历", custom: "calendar" },
  icon("通讯录", "contacts"),
  icon("提醒事项", "reminders"),
  icon("备忘录", "notes"),
  icon("无边记", "freeform"),
  icon("Siri", "siri"),
  icon("Apple TV", "tv"),
  icon("Keynote 讲演", "keynote"),
  icon("音乐", "music"),
  icon("Numbers 表格", "numbers"),
  icon("Pages 文稿", "pages"),
  icon("App Store", "app-store"),
  { name: "系统设置", custom: "settings" },
  icon("Steam", "steam"),
  icon("GitHub Desktop", "github"),
  icon("Shadowrocket", "shadowrocket"),
  icon("终端", "terminal"),
  icon("活动监视器", "activity-monitor"),
  { name: "天气", custom: "weather" },
  { name: "时钟", custom: "clock" },
  { name: "计算器", custom: "calculator" },
  { name: "家庭", custom: "home" },
  { name: "快捷指令", custom: "shortcuts" },
  { name: "图书", custom: "books" },
  { name: "播客", custom: "podcasts" },
  { name: "密码", custom: "passwords" },
  { name: "查找", custom: "findmy" },
  { name: "预览", custom: "preview" },
  { name: "文本编辑", custom: "textedit" },
  { name: "语音备忘录", custom: "voice" },
];

const pageThree: AppItem[] = [
  { name: "磁盘工具", custom: "utility" },
  { name: "控制台", custom: "console" },
  { name: "字体册", custom: "fontbook" },
  { name: "截图", custom: "screenshot" },
  { name: "钥匙串访问", custom: "keys" },
  { name: "迁移助理", custom: "migration" },
  { name: "音频 MIDI 设置", custom: "midi" },
  { name: "屏幕共享", custom: "screenshare" },
  { name: "系统信息", custom: "system-info" },
  { name: "自动操作", custom: "automator" },
  { name: "图像捕捉", custom: "capture" },
  { name: "色彩同步实用工具", custom: "colorsync" },
  { name: "旁白实用工具", custom: "voiceover" },
  { name: "数码测色计", custom: "meter" },
];

const pages = [pageOne, pageTwo, pageThree];

const crossoverFolder = [
  icon("Steam", "steam"),
  icon("Rockstar Games", "crossover"),
  icon("CrossOver", "crossover"),
  icon("终端", "terminal"),
];

const gamesFolder = [
  icon("Steam", "steam"),
  icon("Terraria", "terraria"),
  icon("Stardew Valley", "stardew-valley"),
  icon("鸣潮", "wuthering-waves"),
];

const dockApps: (AppItem & { divider?: boolean })[] = [
  icon("访达", "finder"),
  icon("启动台", "launchpad"),
  icon("Safari", "safari"),
  icon("照片", "photos"),
  icon("信息", "messages"),
  icon("地图", "maps"),
  icon("FaceTime 通话", "facetime"),
  { name: "日历", custom: "calendar" },
  icon("通讯录", "contacts"),
  icon("提醒事项", "reminders"),
  icon("备忘录", "notes"),
  icon("无边记", "freeform"),
  icon("Siri", "siri"),
  icon("Apple TV", "tv"),
  icon("Keynote 讲演", "keynote"),
  icon("音乐", "music"),
  icon("Numbers 表格", "numbers"),
  icon("Pages 文稿", "pages"),
  icon("App Store", "app-store"),
  { name: "系统设置", custom: "settings", divider: true },
  icon("哔哩哔哩", "bilibili"),
  icon("QQ", "qq"),
  icon("微信", "wechat"),
  icon("夸克", "quark"),
  icon("终端", "terminal"),
  icon("活动监视器", "activity-monitor"),
  icon("GitHub Desktop", "github"),
  icon("UU 加速器", "uu-booster"),
  icon("WPS Office", "wps"),
  icon("Google Chrome", "chrome"),
  icon("Obsidian", "obsidian"),
  icon("鸣潮", "wuthering-waves"),
];

const customGlyphs: Record<string, string> = {
  rednote: "小红书",
  bbdc: "不\n背",
  "doubao-browser": "◕",
  calendar: "31",
  settings: "⚙",
  weather: "☀",
  clock: "◷",
  calculator: "＋",
  home: "⌂",
  shortcuts: "◆",
  books: "▥",
  podcasts: "◉",
  passwords: "⚿",
  findmy: "◎",
  preview: "⌕",
  textedit: "A",
  voice: "▥",
  utility: "▰",
  console: ">_",
  fontbook: "F",
  screenshot: "⌖",
  keys: "⚿",
  migration: "⇢",
  midi: "♫",
  screenshare: "▣",
  "system-info": "i",
  automator: "⚙",
  capture: "⌁",
  colorsync: "◉",
  voiceover: "⌘",
  meter: "▥",
};

function AppArtwork({
  app,
  mini = false,
}: {
  app: AppItem;
  mini?: boolean;
}) {
  if (app.folder) {
    const items = app.folder === "games" ? gamesFolder : crossoverFolder;
    return (
      <span className={`folder-art${mini ? " mini" : ""}`}>
        {items.slice(0, 4).map((item) => (
          <img src={item.icon} alt="" key={item.name} />
        ))}
      </span>
    );
  }

  if (app.custom) {
    return (
      <span
        className={`custom-icon custom-icon--${app.custom}${mini ? " mini" : ""}`}
      >
        {customGlyphs[app.custom] ?? "✦"}
      </span>
    );
  }

  return <img className={mini ? "mini" : ""} src={app.icon} alt="" />;
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(true);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState<"crossover" | "games" | null>(null);
  const [toast, setToast] = useState("");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase("zh-CN");
    if (!keyword) return pages[page];
    return pages
      .flat()
      .filter((app) =>
        app.name.toLocaleLowerCase("zh-CN").includes(keyword),
      )
      .slice(0, 35);
  }, [page, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (folder) setFolder(null);
        else if (query) setQuery("");
        else setIsOpen(false);
      }
      if ((event.metaKey && event.key.toLowerCase() === "f") || event.key === "/") {
        if (!isOpen) return;
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "ArrowRight" && isOpen && !query && !folder) {
        setPage((current) => Math.min(2, current + 1));
      }
      if (event.key === "ArrowLeft" && isOpen && !query && !folder) {
        setPage((current) => Math.max(0, current - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [folder, isOpen, query]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 1700);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const chooseApp = (app: AppItem) => {
    if (app.folder) {
      setFolder(app.folder);
      return;
    }
    setToast(`正在打开“${app.name}”…`);
  };

  const finishSwipe = (end: number) => {
    if (touchStart === null || query || folder) return;
    const distance = touchStart - end;
    if (Math.abs(distance) > 48) {
      setPage((current) =>
        distance > 0 ? Math.min(2, current + 1) : Math.max(0, current - 1),
      );
    }
    setTouchStart(null);
  };

  const folderApps = folder === "games" ? gamesFolder : crossoverFolder;
  const folderName = folder === "games" ? "游戏" : "CrossOver（其他）";

  return (
    <main className={`desktop${isOpen ? " launchpad-active" : ""}`}>
      <div className="desktop-wallpaper" aria-hidden="true">
        <i className="wallpaper-shape shape-a" />
        <i className="wallpaper-shape shape-b" />
        <i className="wallpaper-shape shape-c" />
      </div>

      <header className="menu-bar">
        <div>
          <strong>●</strong>
          <b>访达</b>
          <span>文件</span>
          <span>编辑</span>
          <span>显示</span>
          <span>前往</span>
          <span>窗口</span>
          <span>帮助</span>
        </div>
        <div>
          <span>◒</span>
          <span>▰</span>
          <span>7月31日 周四 09:45</span>
        </div>
      </header>

      <button className="desktop-document" onClick={() => setToast("升级清单")}>
        <span>✓</span>
        升级清单
      </button>

      <section
        className={`launchpad${isOpen ? " is-open" : ""}`}
        aria-hidden={!isOpen}
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => finishSwipe(event.changedTouches[0].clientX)}
      >
        <label className="launchpad-search">
          <span aria-hidden="true" />
          <input
            ref={searchRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索"
            aria-label="搜索应用"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="清除搜索">
              ×
            </button>
          )}
        </label>

        <div className={`launchpad-grid page-${page}`} key={`${page}-${query}`}>
          {results.map((app, index) => (
            <button
              className="launchpad-app"
              onClick={() => chooseApp(app)}
              key={`${app.name}-${index}`}
              aria-label={`打开${app.name}`}
            >
              <AppArtwork app={app} />
              <span>{app.name}</span>
            </button>
          ))}
        </div>

        {query && results.length === 0 && (
          <div className="no-results">
            <span>⌕</span>
            <p>没有找到“{query}”</p>
          </div>
        )}

        {!query && (
          <nav className="page-dots" aria-label="启动台页面">
            {pages.map((_, index) => (
              <button
                key={index}
                className={page === index ? "is-active" : ""}
                onClick={() => setPage(index)}
                aria-label={`第 ${index + 1} 页`}
              />
            ))}
          </nav>
        )}
      </section>

      <section
        className={`folder-overlay${folder ? " is-open" : ""}`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setFolder(null);
        }}
        aria-hidden={!folder}
      >
        <div className="folder-window">
          <h2>{folderName}</h2>
          <div>
            {folderApps.map((app) => (
              <button key={app.name} onClick={() => chooseApp(app)}>
                <AppArtwork app={app} />
                <span>{app.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <nav className="dock" aria-label="程序坞">
        <div>
          {dockApps.map((app, index) => (
            <span className="dock-slot" key={`${app.name}-${index}`}>
              {app.divider && <i className="dock-divider" />}
              <button
                className={app.name === "启动台" && isOpen ? "is-running" : ""}
                onClick={() =>
                  app.name === "启动台"
                    ? setIsOpen((current) => !current)
                    : setToast(`正在打开“${app.name}”…`)
                }
                aria-label={`打开${app.name}`}
              >
                <AppArtwork app={app} mini />
                <small>{app.name}</small>
              </button>
            </span>
          ))}
          <span className="dock-divider dock-divider--tail" />
          <button
            className="trash"
            onClick={() => setToast("废纸篓")}
            aria-label="打开废纸篓"
          >
            <span>⌑</span>
            <small>废纸篓</small>
          </button>
        </div>
      </nav>

      <div className={`toast${toast ? " is-visible" : ""}`} role="status">
        {toast}
      </div>
    </main>
  );
}
