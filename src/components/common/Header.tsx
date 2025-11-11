"use client";

import { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";


import { useLocale, useTranslations } from 'next-intl';
import {
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
  Monitor,
  Globe,
  GraduationCap,
  BookOpen,
  Home,
  Info,
  Mail,
  Palette,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { ModeToggle } from "../button/ModeToggle";
import { locales, localeNames, localeFlags, type Locale } from "@/config/i18n.config";

interface Notification {
  id: string;
  title: string;
  time: string;
  read: boolean;
  icon: React.ReactNode;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Bạn có khóa học mới",
    time: "2 giờ trước",
    read: false,
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    id: "2",
    title: "Bài tập đã được chấm",
    time: "5 giờ trước",
    read: false,
    icon: <Check className="h-5 w-5" />,
  },
  {
    id: "3",
    title: "Thông báo hệ thống",
    time: "1 ngày trước",
    read: true,
    icon: <Bell className="h-5 w-5" />,
  },
];

const navigationLinks = [
  { href: "/", label: "nav.home", icon: Home },
  { href: "/courses", label: "nav.courses", icon: BookOpen },
  { href: "/about", label: "nav.about", icon: Info },
  { href: "/contact", label: "nav.contact", icon: Mail },
];

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [notifications] = useState(mockNotifications);

  const t = useTranslations();
const locale = useLocale();
const router = useRouter();

const handleLocaleChange = (newLocale: string) => {
  // Chuyển hướng đến cùng path nhưng với locale mới
  const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
  router.push(newPath);
};
 

  const switchLanguage = (newLocale: string) => {
    const newPath = `/${newLocale}${window.location.pathname.replace(/^\/[a-z]{2}/, '')}`;
    router.push(newPath);
    router.refresh(); // Refresh để load messages mới
  };




  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


 

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.getElementById("header-search")?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search:", searchValue);
    // Implement search logic
  };

  return (
    <>
      <header className={cn("header", scrolled && "header--scrolled")}>
        <div className="header__container">
          {/* Logo */}
          <Link href="/" className="header__logo">
            <GraduationCap className="header__logo-icon" />
            <span className="header__logo-text">
              LMS AI
              <span className="header__logo-badge">Pro</span>
            </span>
          </Link>

          {/* Search - Desktop */}
          <div className="header__search">
            <form onSubmit={handleSearch} className="header__search-wrapper">
              <Search className="header__search-icon" />
              <Input
                id="header-search"
                type="search"
                placeholder={t("header.search")}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="header__search-input"
              />
              <kbd className="header__search-shortcut">⌘K</kbd>
            </form>
          </div>

          {/* Actions */}
          <div className="header__actions">
            {/* Mobile Search Button */}
            <Button
              variant="ghost"
              size="icon"
              className="header__mobile-search"
              onClick={() =>
                document.getElementById("header-search")?.focus()
              }
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>{t("header.language")}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={locale}
                  onValueChange={handleLocaleChange}
                >
                  <DropdownMenuRadioItem value="vi">
                    <span className="mr-2">🇻🇳</span>
                    Tiếng Việt
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="en">
                    <span className="mr-2">🇬🇧</span>
                    English
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Switcher */}
         <ModeToggle />

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="header__notification-badge">
                      <span className="header__notification-badge-ping" />
                      <span className="header__notification-badge-dot" />
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="flex items-center justify-between">
                  {t("header.notifications")}
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                      {unreadCount}
                    </span>
                  )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                {notifications.length > 0 ? (
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className="header__notification"
                      >
                        <div className="header__notification-icon">
                          {notification.icon}
                        </div>
                        <div className="header__notification-content">
                          <p className="header__notification-title">
                            {notification.title}
                          </p>
                          <p className="header__notification-time">
                            {notification.time}
                          </p>
                        </div>
                        {!notification.read && (
                          <span className="header__notification-badge" />
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-sm text-muted-foreground">
                    {t("header.noNotifications")}
                  </div>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center font-medium">
                  {t("header.viewAll")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="header__dropdown-label">
                      <p className="header__dropdown-user-name">{user.name}</p>
                      <p className="header__dropdown-user-email">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="mr-2 h-4 w-4" />
                      <span>{t("header.profile")}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>{t("header.settings")}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t("header.logout")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button size="sm">{t("auth.login")}</Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="header__mobile-menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-nav__overlay"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="mobile-nav__panel">
            <div className="mobile-nav__header">
              <h2 className="mobile-nav__title">Menu</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="mobile-nav__content">
              {/* Mobile Search */}
              <div className="mobile-nav__search">
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder={t("header.search")}
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </form>
              </div>

              {/* Mobile Navigation */}
              <nav className="mobile-nav__nav">
                {navigationLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "mobile-nav__link",
                        isActive && "mobile-nav__link--active"
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon />
                      <span>{t(link.label)}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile User Section */}
              {user && (
                <>
                  <DropdownMenuSeparator className="my-4" />
                  <div className="space-y-1">
                    <Link
                      href="/profile"
                      className="mobile-nav__link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User />
                      <span>{t("header.profile")}</span>
                    </Link>
                    <Link
                      href="/settings"
                      className="mobile-nav__link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Settings />
                      <span>{t("header.settings")}</span>
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="mobile-nav__link w-full text-destructive"
                    >
                      <LogOut />
                      <span>{t("header.logout")}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}