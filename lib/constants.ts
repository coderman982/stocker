export const GUEST_COOKIE = 'stocker_guest';

export const NAV_ITEMS = [
    { href: '/', label: 'Dashboard' },
    { href: '/browse', label: 'Browse' },
    { href: '/screen', label: 'Screener' },
    { href: '/watchlist', label: 'Watchlist' },
    { href: '/alerts', label: 'Alerts' },
];

export const TICKER_TAPE_WIDGET_CONFIG = {
    symbols: [
        { proName: 'FOREXCOM:SPXUSD', title: 'S&P 500' },
        { proName: 'FOREXCOM:NSXUSD', title: 'US 100' },
        { proName: 'FOREXCOM:DJI', title: 'Dow 30' },
        { proName: 'NASDAQ:AAPL', title: 'Apple' },
        { proName: 'NASDAQ:NVDA', title: 'Nvidia' },
        { proName: 'NASDAQ:MSFT', title: 'Microsoft' },
        { proName: 'NASDAQ:TSLA', title: 'Tesla' },
        { proName: 'NASDAQ:AMZN', title: 'Amazon' },
        { proName: 'BITSTAMP:BTCUSD', title: 'Bitcoin' },
        { proName: 'BITSTAMP:ETHUSD', title: 'Ethereum' },
        { proName: 'FX_IDC:EURUSD', title: 'EUR/USD' },
    ],
    showSymbolLogo: true,
    colorTheme: 'dark',
    isTransparent: true,
    displayMode: 'adaptive',
    locale: 'en',
};

// Sign-up form select options
export const INVESTMENT_GOALS = [
    { value: 'Growth', label: 'Growth' },
    { value: 'Income', label: 'Income' },
    { value: 'Balanced', label: 'Balanced' },
    { value: 'Conservative', label: 'Conservative' },
];

export const RISK_TOLERANCE_OPTIONS = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
];

export const PREFERRED_INDUSTRIES = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Energy', label: 'Energy' },
    { value: 'Consumer Goods', label: 'Consumer Goods' },
];

export const ALERT_TYPE_OPTIONS = [
    { value: 'upper', label: 'Upper' },
    { value: 'lower', label: 'Lower' },
];

export const CONDITION_OPTIONS = [
    { value: 'greater', label: 'Greater than (>)' },
    { value: 'less', label: 'Less than (<)' },
];

// TradingView Charts
export const MARKET_OVERVIEW_WIDGET_CONFIG = {
    colorTheme: 'dark', // dark mode
    dateRange: '12M', // last 12 months
    locale: 'en', // language
    largeChartUrl: '', // link to a large chart if needed
    isTransparent: true, // makes background transparent
    showFloatingTooltip: true, // show tooltip on hover
    plotLineColorGrowing: '#45E0B0', // line color when price goes up
    plotLineColorFalling: '#FF6B7A', // line color when price falls
    gridLineColor: 'rgba(240, 243, 250, 0)', // grid line color
    scaleFontColor: '#DBDBDB', // font color for scale
    belowLineFillColorGrowing: 'rgba(41, 98, 255, 0.12)', // fill under line when growing
    belowLineFillColorFalling: 'rgba(41, 98, 255, 0.12)', // fill under line when falling
    belowLineFillColorGrowingBottom: 'rgba(41, 98, 255, 0)',
    belowLineFillColorFallingBottom: 'rgba(41, 98, 255, 0)',
    symbolActiveColor: 'rgba(195, 242, 90, 0.06)', // highlight color for active symbol
    tabs: [
        {
            title: 'Financial',
            symbols: [
                { s: 'NYSE:JPM', d: 'JPMorgan Chase' },
                { s: 'NYSE:WFC', d: 'Wells Fargo Co New' },
                { s: 'NYSE:BAC', d: 'Bank Amer Corp' },
                { s: 'NYSE:HSBC', d: 'Hsbc Hldgs Plc' },
                { s: 'NYSE:C', d: 'Citigroup Inc' },
                { s: 'NYSE:MA', d: 'Mastercard Incorporated' },
            ],
        },
        {
            title: 'Technology',
            symbols: [
                { s: 'NASDAQ:AAPL', d: 'Apple' },
                { s: 'NASDAQ:GOOGL', d: 'Alphabet' },
                { s: 'NASDAQ:MSFT', d: 'Microsoft' },
                { s: 'NASDAQ:FB', d: 'Meta Platforms' },
                { s: 'NYSE:ORCL', d: 'Oracle Corp' },
                { s: 'NASDAQ:INTC', d: 'Intel Corp' },
            ],
        },
        {
            title: 'Services',
            symbols: [
                { s: 'NASDAQ:AMZN', d: 'Amazon' },
                { s: 'NYSE:BABA', d: 'Alibaba Group Hldg Ltd' },
                { s: 'NYSE:T', d: 'At&t Inc' },
                { s: 'NYSE:WMT', d: 'Walmart' },
                { s: 'NYSE:V', d: 'Visa' },
            ],
        },
    ],
    support_host: 'https://www.tradingview.com', // TradingView host
    backgroundColor: '#0B110E', // background color
    width: '100%', // full width
    height: 600, // height in px
    showSymbolLogo: true, // show logo next to symbols
    showChart: true, // display mini chart
};

export const HEATMAP_WIDGET_CONFIG = {
    dataSource: 'SPX500',
    blockSize: 'market_cap_basic',
    blockColor: 'change',
    grouping: 'sector',
    isTransparent: true,
    locale: 'en',
    symbolUrl: '',
    colorTheme: 'dark',
    exchanges: [],
    hasTopBar: false,
    isDataSetEnabled: false,
    isZoomEnabled: true,
    hasSymbolTooltip: true,
    isMonoSize: false,
    width: '100%',
    height: '600',
};

export const TOP_STORIES_WIDGET_CONFIG = {
    displayMode: 'regular',
    feedMode: 'market',
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    market: 'stock',
    width: '100%',
    height: '600',
};

export const MARKET_DATA_WIDGET_CONFIG = {
    title: 'Stocks',
    width: '100%',
    height: 600,
    locale: 'en',
    showSymbolLogo: true,
    colorTheme: 'dark',
    isTransparent: false,
    backgroundColor: '#0B110E',
    symbolsGroups: [
        {
            name: 'Financial',
            symbols: [
                { name: 'NYSE:JPM', displayName: 'JPMorgan Chase' },
                { name: 'NYSE:WFC', displayName: 'Wells Fargo Co New' },
                { name: 'NYSE:BAC', displayName: 'Bank Amer Corp' },
                { name: 'NYSE:HSBC', displayName: 'Hsbc Hldgs Plc' },
                { name: 'NYSE:C', displayName: 'Citigroup Inc' },
                { name: 'NYSE:MA', displayName: 'Mastercard Incorporated' },
            ],
        },
        {
            name: 'Technology',
            symbols: [
                { name: 'NASDAQ:AAPL', displayName: 'Apple' },
                { name: 'NASDAQ:GOOGL', displayName: 'Alphabet' },
                { name: 'NASDAQ:MSFT', displayName: 'Microsoft' },
                { name: 'NASDAQ:FB', displayName: 'Meta Platforms' },
                { name: 'NYSE:ORCL', displayName: 'Oracle Corp' },
                { name: 'NASDAQ:INTC', displayName: 'Intel Corp' },
            ],
        },
        {
            name: 'Services',
            symbols: [
                { name: 'NASDAQ:AMZN', displayName: 'Amazon' },
                { name: 'NYSE:BABA', displayName: 'Alibaba Group Hldg Ltd' },
                { name: 'NYSE:T', displayName: 'At&t Inc' },
                { name: 'NYSE:WMT', displayName: 'Walmart' },
                { name: 'NYSE:V', displayName: 'Visa' },
            ],
        },
    ],
};

export const SYMBOL_INFO_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 170,
});

export const CANDLE_CHART_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: true,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 1,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#0B110E',
    gridColor: '#0B110E',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const BASELINE_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: false,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 10,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#0B110E',
    gridColor: '#0B110E',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const TECHNICAL_ANALYSIS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 400,
    interval: '1h',
    largeChartUrl: '',
});

export const COMPANY_PROFILE_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 440,
});

export const COMPANY_FINANCIALS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 464,
    displayMode: 'regular',
    largeChartUrl: '',
});

export const POPULAR_STOCK_SYMBOLS = [
    // Tech Giants (the big technology companies)
    'AAPL',
    'MSFT',
    'GOOGL',
    'AMZN',
    'TSLA',
    'META',
    'NVDA',
    'NFLX',
    'ORCL',
    'CRM',

    // Growing Tech Companies
    'ADBE',
    'INTC',
    'AMD',
    'PYPL',
    'UBER',
    'ZOOM',
    'SPOT',
    'SQ',
    'SHOP',
    'ROKU',

    // Newer Tech Companies
    'SNOW',
    'PLTR',
    'COIN',
    'RBLX',
    'DDOG',
    'CRWD',
    'NET',
    'OKTA',
    'TWLO',
    'ZM',

    // Consumer & Delivery Apps
    'DOCU',
    'PTON',
    'PINS',
    'SNAP',
    'LYFT',
    'DASH',
    'ABNB',
    'RIVN',
    'LCID',
    'NIO',

    // International Companies
    'XPEV',
    'LI',
    'BABA',
    'JD',
    'PDD',
    'TME',
    'BILI',
    'DIDI',
    'GRAB',
    'SE',
];

export type KnownStock = {
    name: string;
    exchange?: string;
    industry?: string;
    type?: string;
};

export const STOCK_METADATA: Record<string, KnownStock> = {
    AAPL: { name: 'Apple Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    MSFT: { name: 'Microsoft Corporation', exchange: 'NASDAQ', industry: 'Technology' },
    GOOGL: { name: 'Alphabet Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    AMZN: { name: 'Amazon.com, Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical' },
    TSLA: { name: 'Tesla, Inc.', exchange: 'NASDAQ', industry: 'Automotive' },
    META: { name: 'Meta Platforms, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    NVDA: { name: 'NVIDIA Corporation', exchange: 'NASDAQ', industry: 'Technology' },
    NFLX: { name: 'Netflix, Inc.', exchange: 'NASDAQ', industry: 'Communication Services' },
    ORCL: { name: 'Oracle Corporation', exchange: 'NYSE', industry: 'Technology' },
    CRM: { name: 'Salesforce, Inc.', exchange: 'NYSE', industry: 'Technology' },
    ADBE: { name: 'Adobe Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    INTC: { name: 'Intel Corporation', exchange: 'NASDAQ', industry: 'Technology' },
    AMD: { name: 'Advanced Micro Devices, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    PYPL: { name: 'PayPal Holdings, Inc.', exchange: 'NASDAQ', industry: 'Financial Services' },
    UBER: { name: 'Uber Technologies, Inc.', exchange: 'NYSE', industry: 'Technology' },
    ZOOM: { name: 'Zoom Video Communications, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    SPOT: { name: 'Spotify Technology S.A.', exchange: 'NYSE', industry: 'Communication Services' },
    SQ: { name: 'Block, Inc.', exchange: 'NYSE', industry: 'Financial Services' },
    SHOP: { name: 'Shopify Inc.', exchange: 'NYSE', industry: 'Technology' },
    ROKU: { name: 'Roku, Inc.', exchange: 'NASDAQ', industry: 'Communication Services' },
    SNOW: { name: 'Snowflake Inc.', exchange: 'NYSE', industry: 'Technology' },
    PLTR: { name: 'Palantir Technologies Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    COIN: { name: 'Coinbase Global, Inc.', exchange: 'NASDAQ', industry: 'Financial Services' },
    RBLX: { name: 'Roblox Corporation', exchange: 'NYSE', industry: 'Technology' },
    DDOG: { name: 'Datadog, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    CRWD: { name: 'CrowdStrike Holdings, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    NET: { name: 'Cloudflare, Inc.', exchange: 'NYSE', industry: 'Technology' },
    OKTA: { name: 'Okta, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    TWLO: { name: 'Twilio Inc.', exchange: 'NYSE', industry: 'Technology' },
    ZM: { name: 'Zoom Video Communications, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    DOCU: { name: 'DocuSign, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    PTON: { name: 'Peloton Interactive, Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical' },
    PINS: { name: 'Pinterest, Inc.', exchange: 'NYSE', industry: 'Communication Services' },
    SNAP: { name: 'Snap Inc.', exchange: 'NYSE', industry: 'Communication Services' },
    LYFT: { name: 'Lyft, Inc.', exchange: 'NASDAQ', industry: 'Technology' },
    DASH: { name: 'DoorDash, Inc.', exchange: 'NYSE', industry: 'Technology' },
    ABNB: { name: 'Airbnb, Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical' },
    RIVN: { name: 'Rivian Automotive, Inc.', exchange: 'NASDAQ', industry: 'Automotive' },
    LCID: { name: 'Lucid Group, Inc.', exchange: 'NASDAQ', industry: 'Automotive' },
    NIO: { name: 'NIO Inc.', exchange: 'NYSE', industry: 'Automotive' },
    XPEV: { name: 'XPeng Inc.', exchange: 'NYSE', industry: 'Automotive' },
    LI: { name: 'Li Auto Inc.', exchange: 'NASDAQ', industry: 'Automotive' },
    BABA: { name: 'Alibaba Group Holding Limited', exchange: 'NYSE', industry: 'Consumer Cyclical' },
    JD: { name: 'JD.com, Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical' },
    PDD: { name: 'PDD Holdings Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical' },
    TME: { name: 'Tencent Music Entertainment Group', exchange: 'NYSE', industry: 'Communication Services' },
    BILI: { name: 'Bilibili Inc.', exchange: 'NASDAQ', industry: 'Communication Services' },
    DIDI: { name: 'DiDi Global Inc.', exchange: 'OTC', industry: 'Technology' },
    GRAB: { name: 'Grab Holdings Limited', exchange: 'NASDAQ', industry: 'Technology' },
    SE: { name: 'Sea Limited', exchange: 'NYSE', industry: 'Technology' },
    JPM: { name: 'JPMorgan Chase & Co.', exchange: 'NYSE', industry: 'Financial Services' },
    V: { name: 'Visa Inc.', exchange: 'NYSE', industry: 'Financial Services' },
    WMT: { name: 'Walmart Inc.', exchange: 'NYSE', industry: 'Consumer Defensive' },
    COST: { name: 'Costco Wholesale Corporation', exchange: 'NASDAQ', industry: 'Consumer Defensive' },
    LLY: { name: 'Eli Lilly and Company', exchange: 'NYSE', industry: 'Healthcare' },
    TCEHY: { name: 'Tencent Holdings Limited', exchange: 'OTC', industry: 'Technology' },
    HSBC: { name: 'HSBC Holdings plc', exchange: 'NYSE', industry: 'Financial Services' },
    BP: { name: 'BP p.l.c.', exchange: 'NYSE', industry: 'Energy' },
    AZN: { name: 'AstraZeneca PLC', exchange: 'NASDAQ', industry: 'Healthcare' },
    SHEL: { name: 'Shell plc', exchange: 'NYSE', industry: 'Energy' },
    UL: { name: 'Unilever PLC', exchange: 'NYSE', industry: 'Consumer Defensive' },
    GSK: { name: 'GSK plc', exchange: 'NASDAQ', industry: 'Healthcare' },
    SAP: { name: 'SAP SE', exchange: 'NYSE', industry: 'Technology' },
    SIEGY: { name: 'Siemens AG', exchange: 'OTC', industry: 'Industrials' },
    DTEGY: { name: 'Deutsche Telekom AG', exchange: 'OTC', industry: 'Communication Services' },
    MBGYY: { name: 'Mercedes-Benz Group AG', exchange: 'OTC', industry: 'Automotive' },
    VWAGY: { name: 'Volkswagen AG', exchange: 'OTC', industry: 'Automotive' },
    BAYNY: { name: 'Bayer AG', exchange: 'OTC', industry: 'Healthcare' },
    TM: { name: 'Toyota Motor Corporation', exchange: 'NYSE', industry: 'Automotive' },
    SONY: { name: 'Sony Group Corporation', exchange: 'NYSE', industry: 'Technology' },
    HMC: { name: 'Honda Motor Co., Ltd.', exchange: 'NYSE', industry: 'Automotive' },
    NTDOY: { name: 'Nintendo Co., Ltd.', exchange: 'OTC', industry: 'Technology' },
    SFTBY: { name: 'SoftBank Group Corp.', exchange: 'OTC', industry: 'Financial Services' },
    MUFG: { name: 'Mitsubishi UFJ Financial Group, Inc.', exchange: 'NYSE', industry: 'Financial Services' },
    LVMUY: { name: 'LVMH Moët Hennessy Louis Vuitton SE', exchange: 'OTC', industry: 'Consumer Cyclical' },
    TTE: { name: 'TotalEnergies SE', exchange: 'NYSE', industry: 'Energy' },
    SNY: { name: 'Sanofi', exchange: 'NASDAQ', industry: 'Healthcare' },
    EADSY: { name: 'Airbus SE', exchange: 'OTC', industry: 'Industrials' },
    BNPPY: { name: 'BNP Paribas SA', exchange: 'OTC', industry: 'Financial Services' },
    INFY: { name: 'Infosys Limited', exchange: 'NYSE', industry: 'Technology' },
    WIT: { name: 'Wipro Limited', exchange: 'NYSE', industry: 'Technology' },
    HDB: { name: 'HDFC Bank Limited', exchange: 'NYSE', industry: 'Financial Services' },
    IBN: { name: 'ICICI Bank Limited', exchange: 'NYSE', industry: 'Financial Services' },
    RY: { name: 'Royal Bank of Canada', exchange: 'NYSE', industry: 'Financial Services' },
    TD: { name: 'Toronto-Dominion Bank', exchange: 'NYSE', industry: 'Financial Services' },
    ENB: { name: 'Enbridge Inc.', exchange: 'NYSE', industry: 'Energy' },
    BN: { name: 'Brookfield Corporation', exchange: 'NYSE', industry: 'Financial Services' },
    BNS: { name: 'Bank of Nova Scotia', exchange: 'NYSE', industry: 'Financial Services' },
    PBR: { name: 'Petróleo Brasileiro S.A. - Petrobras', exchange: 'NYSE', industry: 'Energy' },
    VALE: { name: 'Vale S.A.', exchange: 'NYSE', industry: 'Basic Materials' },
    ITUB: { name: 'Itaú Unibanco Holding S.A.', exchange: 'NYSE', industry: 'Financial Services' },
    ABEV: { name: 'Ambev S.A.', exchange: 'NYSE', industry: 'Consumer Defensive' },
    BBD: { name: 'Banco Bradesco S.A.', exchange: 'NYSE', industry: 'Financial Services' },
    BHP: { name: 'BHP Group Limited', exchange: 'NYSE', industry: 'Basic Materials' },
    RIO: { name: 'Rio Tinto Limited', exchange: 'NYSE', industry: 'Basic Materials' },
    WBC: { name: 'Westpac Banking Corporation', exchange: 'NYSE', industry: 'Financial Services' },
    QAN: { name: 'Qantas Airways Limited', exchange: 'OTC', industry: 'Industrials' },
};

export const POPULAR_STOCK_SUGGESTIONS: StockWithWatchlistStatus[] =
    POPULAR_STOCK_SYMBOLS.slice(0, 10).map((symbol) => ({
        symbol,
        name: STOCK_METADATA[symbol]?.name ?? symbol,
        exchange: STOCK_METADATA[symbol]?.exchange ?? 'US',
        type: STOCK_METADATA[symbol]?.type ?? 'Common Stock',
        isInWatchlist: false,
    }));

export const SCREENER_UNIVERSE = [
    'AAPL', 'MSFT', 'NVDA', 'GOOGL', 'AMZN', 'META', 'TSLA', 'JPM', 'V', 'WMT',
    'COST', 'LLY', 'AMD', 'CRM', 'ADBE', 'PYPL', 'UBER', 'SNOW',
] as const;

export const COUNTRY_STOCK_GROUPS = [
    {
        code: 'US',
        label: 'United States',
        symbols: ['AAPL', 'MSFT', 'NVDA', 'AMZN', 'GOOGL', 'META', 'TSLA', 'JPM', 'V', 'WMT', 'COST', 'LLY'],
    },
    {
        code: 'CN',
        label: 'China',
        symbols: ['BABA', 'JD', 'PDD', 'NIO', 'XPEV', 'LI', 'BILI', 'TME', 'TCEHY'],
    },
    {
        code: 'GB',
        label: 'United Kingdom',
        symbols: ['HSBC', 'BP', 'AZN', 'SHEL', 'UL', 'GSK'],
    },
    {
        code: 'DE',
        label: 'Germany',
        symbols: ['SAP', 'SIEGY', 'DTEGY', 'MBGYY', 'VWAGY', 'BAYNY'],
    },
    {
        code: 'JP',
        label: 'Japan',
        symbols: ['TM', 'SONY', 'HMC', 'NTDOY', 'SFTBY', 'MUFG'],
    },
    {
        code: 'FR',
        label: 'France',
        symbols: ['LVMUY', 'TTE', 'SNY', 'EADSY', 'BNPPY'],
    },
    {
        code: 'IN',
        label: 'India',
        symbols: ['INFY', 'WIT', 'HDB', 'IBN'],
    },
    {
        code: 'CA',
        label: 'Canada',
        symbols: ['SHOP', 'RY', 'TD', 'ENB', 'BN', 'BNS'],
    },
    {
        code: 'SG',
        label: 'Singapore',
        symbols: ['GRAB', 'SE'],
    },
    {
        code: 'BR',
        label: 'Brazil',
        symbols: ['PBR', 'VALE', 'ITUB', 'ABEV', 'BBD'],
    },
    {
        code: 'AU',
        label: 'Australia',
        symbols: ['BHP', 'RIO', 'WBC', 'QAN'],
    },
] as const;

export const NO_MARKET_NEWS =
    '<p class="mobile-text" style="margin:0 0 20px 0;font-size:16px;line-height:1.6;color:#4b5563;">No market news available today. Please check back tomorrow.</p>';

export const WATCHLIST_TABLE_HEADER = [
    'Company',
    'Symbol',
    'Price',
    'Change',
    'Market Cap',
    'P/E Ratio',
    'Alert',
    'Action',
];
