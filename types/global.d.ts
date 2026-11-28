import type {
    Control,
    FieldError,
    RegisterOptions,
    UseFormRegister,
} from 'react-hook-form';

declare global {
    type SignInFormData = {
        email: string;
        password: string;
    };

    type SignUpFormData = {
        fullName: string;
        email: string;
        password: string;
        country: string;
        investmentGoals: string;
        riskTolerance: string;
        preferredIndustry: string;
    };

    type CountrySelectProps = {
        name: string;
        label: string;
        control: Control<SignUpFormData>;
        error?: FieldError;
        required?: boolean;
    };

    type FormInputProps = {
        name: string;
        label: string;
        placeholder: string;
        type?: string;
        register: UseFormRegister;
        error?: FieldError;
        validation?: RegisterOptions;
        disabled?: boolean;
        value?: string;
    };

    type Option = {
        value: string;
        label: string;
    };

    type SelectFieldProps = {
        name: keyof SignUpFormData;
        label: string;
        placeholder: string;
        options: readonly Option[];
        control: Control<SignUpFormData>;
        error?: FieldError;
        required?: boolean;
    };

    type FooterLinkProps = {
        text: string;
        linkText: string;
        href: string;
    };

    type SearchCommandProps = {
        renderAs?: 'button' | 'text';
        label?: string;
        initialStocks?: StockWithWatchlistStatus[];
    };

    type UserForNewsEmail = {
        id: string;
        email: string;
        name: string;
    };

    type WelcomeEmailData = {
        email: string;
        name: string;
        intro: string;
    };

    type User = {
        id: string;
        name: string;
        email: string;
        isGuest: boolean;
    };

    type Stock = {
        symbol: string;
        name: string;
        exchange: string;
        type: string;
        description?: string;
        ipoDate?: string;
        ipoStatus?: string;
        ipoPrice?: string;
    };

    type StockWithWatchlistStatus = Stock & {
        isInWatchlist: boolean;
    };

    type BrowseStock = StockWithWatchlistStatus & {
        countryCode: string;
        countryName: string;
        industry?: string;
        marketCap?: number;
    };

    type CountryBrowseOption = {
        code: string;
        label: string;
        symbolCount: number;
    };

    type BrowseByCountryData = {
        countries: CountryBrowseOption[];
        selectedCountry: CountryBrowseOption;
        stocks: BrowseStock[];
    };

    type BrowsePageProps = {
        searchParams: Promise<{
            country?: string;
        }>;
    };

    type FinnhubSearchResult = {
        symbol: string;
        description: string;
        displaySymbol?: string;
        type: string;
    };

    type FinnhubSearchResponse = {
        count: number;
        result: FinnhubSearchResult[];
    };

    type StockDetailsPageProps = {
        params: Promise<{
            symbol: string;
        }>;
    };

    type WatchlistButtonProps = {
        symbol: string;
        company: string;
        isInWatchlist: boolean;
        showTrashIcon?: boolean;
        type?: 'button' | 'icon';
        onWatchlistChange?: (symbol: string, isAdded: boolean) => void;
    };

    type QuoteData = {
        c?: number;
        dp?: number;
    };

    type ProfileData = {
        name?: string;
        marketCapitalization?: number;
    };

    type FinancialsData = {
        metric?: { [key: string]: number };
    };

    type SelectedStock = {
        symbol: string;
        company: string;
        currentPrice?: number;
    };

    type WatchlistTableProps = {
        watchlist: StockWithData[];
    };

    type StockWithData = {
        userId: string;
        symbol: string;
        company: string;
        addedAt: Date;
        currentPrice?: number;
        changePercent?: number;
        priceFormatted?: string;
        changeFormatted?: string;
        marketCap?: string;
        peRatio?: string;
    };

    type WatchlistRow = {
        symbol: string;
        company: string;
        addedAt: string;
        price?: number;
        change?: number;
        changePercent?: number;
        marketCap?: number;
        peRatio?: number;
        exchange?: string;
        hasLiveData: boolean;
    };

    type AlertsListProps = {
        alertData: Alert[] | undefined;
    };

    type MarketNewsArticle = {
        id: number;
        headline: string;
        summary: string;
        source: string;
        url: string;
        datetime: number;
        category: string;
        related: string;
        image?: string;
    };

    type WatchlistNewsProps = {
        news?: MarketNewsArticle[];
    };

    type AlertData = {
        symbol: string;
        company: string;
        alertName: string;
        alertType: 'upper' | 'lower';
        threshold: string;
    };

    type AlertModalProps = {
        alertId?: string;
        alertData?: AlertData;
        action?: string;
        open: boolean;
        setOpen: (open: boolean) => void;
    };

    type RawNewsArticle = {
        id: number;
        headline?: string;
        summary?: string;
        source?: string;
        url?: string;
        datetime?: number;
        image?: string;
        category?: string;
        related?: string;
    };

    type Alert = {
        id: string;
        symbol: string;
        company: string;
        alertName: string;
        currentPrice: number;
        alertType: 'upper' | 'lower';
        threshold: number;
        changePercent?: number;
    };

    type PriceAlertDirection = 'upper' | 'lower';

    type PriceAlertView = {
        id: string;
        symbol: string;
        company: string;
        name: string;
        direction: PriceAlertDirection;
        threshold: number;
        createdAt: string;
        triggeredAt?: string | null;
        active: boolean;
    };

    type PriceAlertInput = {
        symbol: string;
        company: string;
        name: string;
        direction: PriceAlertDirection;
        threshold: number;
    };
}

export {};
