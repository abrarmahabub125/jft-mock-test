import AppLogo from "../common/AppLogo";
import ThemeToggle from "../common/ThemeToggle";
import MainNavigation from "../navigation/MainNavigation";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page flex h-12 items-center gap-3 md:h-14 md:gap-4">
        <div className="min-w-0 shrink-0">
          <AppLogo />
        </div>
        <MainNavigation />
        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
