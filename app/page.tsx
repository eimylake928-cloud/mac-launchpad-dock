"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type AppItem = {
  name: string;
  icon: string;
  color: string;
  tint?: string;
  folder?: string;
};

const apps: AppItem[] = [
  { name: "Safari", icon: "🧭", color: "#f7fbff" },
  { name: "邮件", icon: "✉️", color: "#1c8dff" },
  { name: "信息", icon: "●●●", color: "#20c967", tint: "#ffffff" },
  { name: "照片", icon: "✿", color: "#ffffff", tint: "#ff5d65" },
  { name: "日历", icon: "31", color: "#ffffff", tint: "#ef3e3e" },
  { name: "备忘录", icon: "≡", color: "#fff9c9", tint: "#8a7951" },
  { name: "地图", icon: "⌁", color: "#c9efd3", tint: "#1672ff" },
  { name: "音乐", icon: "♫", color: "#fa496e", tint: "#ffffff" },
  { name: "播客", icon: "◉", color: "#9b52e9", tint: "#ffffff" },
  { name: "FaceTime 通话", icon: "▰", color: "#28c858", tint: "#ffffff" },
  { name: "提醒事项", icon: "☷", color: "#ffffff", tint: "#3564ff" },
  { name: "时钟", icon: "◷", color: "#131313", tint: "#ffffff" },
  { name: "家庭", icon: "⌂", color: "#ff8b2f", tint: "#ffffff" },
  { name: "天气", icon: "☀", color: "#55a9ff", tint: "#ffffff" },
  { name: "图书", icon: "▥", color: "#ff8a28", tint: "#ffffff" },
  { name: "App Store", icon: "A", color: "#168bff", tint: "#ffffff" },
  { name: "系统设置", icon: "⚙", color: "#7c838b", tint: "#ffffff" },
  { name: "实用工具", icon: "🔧", color: "#d8dde2" },
];

const folderApps: AppItem[] = [
  { name: "微信", icon: "●●", color: "#23c766", tint: "#ffffff" },
  { name: "小红书", icon: "RED", color: "#ff2f3e", tint: "#ffffff" },
  { name: "飞书", icon: "✓", color: "#3370ff", tint: "#ffffff" },
  { name: "钉钉", icon: "⚡", color: "#1989ff", tint: "#ffffff" },
  { name: "腾讯会议", icon: "▰", color: "#2f83ff", tint: "#ffffff" },
  { name: "微博", icon: "◎", color: "#ff9b19", tint: "#ffffff" },
];

const dockApps = [
  { name: "访达", icon: "☻", color: "#6fc7ef" },
  { name: "Safari", icon: "🧭", color: "#f6fbff" },
  { name: "信息", icon: "●●●", color: "#24c962" },
  { name: "邮件", icon: "✉️", color: "#178cff" },
  { name: "照片", icon: "✿", color: "#ffffff" },
];

const dockTail = [
  { name: "系统设置", icon: "⚙", color: "#737b83" },
  { name: "废纸篓", icon: "⌑", color: "#e9edf0" },
];

function AppIcon({
  app,
  onOpen,
  compact = false,
}: {
  app: AppItem;
  onOpen: (name: string) => void;
  compact?: boolean;
}) {
  return (
    <button
      className={`app-item${compact ? " app-item--compact" : ""}`}
      onClick={() => onOpen(app.name)}
      aria-label={`打开${app.name}`}
    >
      <span
        className="app-icon"
        style={{ background: app.color, color: app.tint ?? "#20232a" }}
      >
        <span>{app.icon}</span>
      </span>
      <span className="app-name">{app.name}</span>
    </button>
  );
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [folderOpen, setFolderOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [time, setTime] = useState("");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const pageSize = 12;
  const filteredApps = useMemo(() => {
    const all = [{ name: "社交", icon: "", color: "", folder: "社交" }, ...apps];
    const keyword = query.trim().toLowerCase();
    if (!keyword) return all;
    return [...all, ...folderApps].filter((app) =>
      app.name.toLowerCase().includes(keyword),
    );
  }, [query]);
  const pageCount = Math.max(1, Math.ceil(filteredApps.length / pageSize));
  const visibleApps = filteredApps.slice(page * pageSize, (page + 1) * pageSize);

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("zh-CN", {
          month: "short",
          day: "numeric",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };
    updateTime();
    const timer = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (folderOpen) setFolderOpen(false);
        else if (isOpen) setIsOpen(false);
      }
      if (event.key === "/" && isOpen) {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "ArrowRight" && isOpen && !query) {
        setPage((current) => Math.min(pageCount - 1, current + 1));
      }
      if (event.key === "ArrowLeft" && isOpen && !query) {
        setPage((current) => Math.max(0, current - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [folderOpen, isOpen, pageCount, query]);

  useEffect(() => {
    setPage(0);
  }, [query]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openApp = (name: string) => {
    setToast(`正在打开“${name}”…`);
  };

  const openFolder = () => {
    setFolderOpen(true);
    setQuery("");
  };

  const handleSwipe = (endX: number) => {
    if (touchStart === null || query) return;
    const distance = touchStart - endX;
    if (Math.abs(distance) > 42) {
      setPage((current) =>
        distance > 0
          ? Math.min(pageCount - 1, current + 1)
          : Math.max(0, current - 1),
      );
    }
    setTouchStart(null);
  };

  return (
    <main className="mac-desktop">
      <div className="wallpaper" aria-hidden="true">
        <span className="wallpaper-blob wallpaper-blob--one" />
        <span className="wallpaper-blob wallpaper-blob--two" />
        <span className="wallpaper-blob wallpaper-blob--three" />
        <span className="wallpaper-grain" />
      </div>

      <header className="menu-bar">
        <div className="menu-left">
          <span className="apple-mark" aria-label="Apple">
            ●
          </span>
          <strong>访达</strong>
          <span>文件</span>
          <span>编辑</span>
          <span>显示</span>
          <span>前往</span>
          <span>窗口</span>
          <span>帮助</span>
        </div>
        <div className="menu-right">
          <span className="menu-symbol">⌁</span>
          <span className="wifi-symbol">◒</span>
          <span className="battery-symbol" aria-label="电量 87%">
            <i />
          </span>
          <span>{time}</span>
        </div>
      </header>

      <section className="desktop-greeting" aria-label="桌面">
        <p>星期四</p>
        <h1>让熟悉的启动台，继续留在你的 Mac 上。</h1>
        <span>从下方程序坞打开</span>
      </section>

      <button
        className="desktop-file"
        onClick={() => setToast("桌面文件只是演示内容")}
        aria-label="打开升级清单"
      >
        <span className="file-paper">✓</span>
        <span>升级清单</span>
      </button>

      <div
        className={`launchpad-stage${isOpen ? " is-open" : ""}`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
        aria-hidden={!isOpen}
      >
        <section
          className="launchpad-panel"
          role="dialog"
          aria-modal="true"
          aria-label="启动台"
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={(event) => handleSwipe(event.changedTouches[0].clientX)}
        >
          <div className="panel-handle" aria-hidden="true" />
          <div className="panel-heading">
            <div>
              <span className="eyebrow">LAUNCHPAD</span>
              <h2>所有应用</h2>
            </div>
            <button
              className="close-button"
              onClick={() => setIsOpen(false)}
              aria-label="关闭启动台"
            >
              ×
            </button>
          </div>

          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索应用"
              aria-label="搜索应用"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="清除搜索">
                ×
              </button>
            )}
            <kbd>/</kbd>
          </label>

          <div className="apps-viewport">
            <div className="apps-grid" key={`${page}-${query}`}>
              {visibleApps.map((app) =>
                app.folder ? (
                  <button
                    className="app-item"
                    onClick={openFolder}
                    key={app.name}
                    aria-label="打开社交文件夹"
                  >
                    <span className="folder-icon">
                      {folderApps.slice(0, 4).map((folderApp) => (
                        <span
                          key={folderApp.name}
                          style={{
                            background: folderApp.color,
                            color: folderApp.tint,
                          }}
                        >
                          {folderApp.icon.slice(0, 1)}
                        </span>
                      ))}
                    </span>
                    <span className="app-name">社交</span>
                  </button>
                ) : (
                  <AppIcon app={app} onOpen={openApp} key={app.name} />
                ),
              )}
            </div>
            {visibleApps.length === 0 && (
              <div className="empty-state">
                <span>⌕</span>
                <p>没有找到“{query}”</p>
                <small>试试应用名称中的其他文字</small>
              </div>
            )}
          </div>

          {!query && pageCount > 1 && (
            <div className="pagination" aria-label="启动台分页">
              <button
                onClick={() => setPage((current) => Math.max(0, current - 1))}
                disabled={page === 0}
                aria-label="上一页"
              >
                ‹
              </button>
              <div>
                {Array.from({ length: pageCount }, (_, index) => (
                  <button
                    key={index}
                    className={page === index ? "is-active" : ""}
                    onClick={() => setPage(index)}
                    aria-label={`第 ${index + 1} 页`}
                  />
                ))}
              </div>
              <button
                onClick={() =>
                  setPage((current) => Math.min(pageCount - 1, current + 1))
                }
                disabled={page === pageCount - 1}
                aria-label="下一页"
              >
                ›
              </button>
            </div>
          )}
        </section>
      </div>

      <div
        className={`folder-stage${folderOpen ? " is-open" : ""}`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setFolderOpen(false);
        }}
        aria-hidden={!folderOpen}
      >
        <section className="folder-panel" role="dialog" aria-label="社交文件夹">
          <div className="folder-title">
            <div>
              <span className="eyebrow">文件夹</span>
              <h3>社交</h3>
            </div>
            <button onClick={() => setFolderOpen(false)} aria-label="关闭文件夹">
              ×
            </button>
          </div>
          <div className="folder-grid">
            {folderApps.map((app) => (
              <AppIcon app={app} onOpen={openApp} compact key={app.name} />
            ))}
          </div>
        </section>
      </div>

      <nav className="dock-wrap" aria-label="程序坞">
        <div className="dock">
          {dockApps.map((app) => (
            <button
              key={app.name}
              className="dock-app"
              onClick={() => openApp(app.name)}
              aria-label={`打开${app.name}`}
            >
              <span style={{ background: app.color }}>{app.icon}</span>
              <small>{app.name}</small>
            </button>
          ))}
          <button
            className={`dock-app launchpad-dock${isOpen ? " is-active" : ""}`}
            onClick={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? "关闭启动台" : "打开启动台"}
          >
            <span>
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <small>启动台</small>
          </button>
          <span className="dock-divider" aria-hidden="true" />
          {dockTail.map((app) => (
            <button
              key={app.name}
              className="dock-app"
              onClick={() => openApp(app.name)}
              aria-label={`打开${app.name}`}
            >
              <span style={{ background: app.color }}>{app.icon}</span>
              <small>{app.name}</small>
            </button>
          ))}
        </div>
      </nav>

      <div className={`toast${toast ? " is-visible" : ""}`} role="status">
        <span>✓</span>
        {toast}
      </div>
    </main>
  );
}
