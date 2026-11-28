import Logo from "@/components/Logo";
import NavItems from "@/components/NavItems";
import UserDropdown from "@/components/UserDropdown";
import SearchCommand from "@/components/SearchCommand";
import { searchStocks } from "@/lib/actions/finnhub.actions";

const Header = async ({ user }: { user: User }) => {
  const initialStocks = await searchStocks();

  return (
    <header className="header">
      <div className="container header-wrapper">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden md:block">
            <NavItems initialStocks={initialStocks} isGuest={user.isGuest} />
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <SearchCommand
            renderAs="button"
            label="Search stocks"
            initialStocks={initialStocks}
          />
          <UserDropdown user={user} initialStocks={initialStocks} />
        </div>
      </div>
    </header>
  );
};

export default Header;
