export type Sponsor = {
  name: string;
  logo: string;
  description: string;
  website: string;
};

export type SponsorTier = {
  title: string;
  sponsors: Sponsor[];
};

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    title: "Title Sponsor",
    sponsors: [
      {
        name: "Optiver",
        logo: "/sponsors/optiver.png",
        description: `Optiver is a global market maker founded in Amsterdam, with offices in London, Chicago, Austin, New York, Sydney, Shanghai, Hong Kong, Singapore, Taipei and Mumbai. Established in 1986, today we are a leading liquidity provider, with close to 2,000 employees in offices around the world, united in our commitment to improve the market through competitive pricing, execution and risk management. By providing liquidity on multiple exchanges across the world in various financial instruments we participate in the safeguarding of healthy and efficient markets. We provide liquidity to financial markets using our own capital, at our own risk, trading a wide range of products: listed derivatives, cash equities, ETFs, bonds and foreign currencies.`,
        website: "https://www.optiver.com",
      },
    ],
  },
  {
    title: "Gold Sponsor",
    sponsors: [
      {
        name: "Da Vinci",
        logo: "/sponsors/da-vinci.png",
        description: `Da Vinci is a proprietary trading house founded in 2015, specialised in solving market
inefficiencies, identifying opportunities based on volatility arbitrage and delta1 strategies
and providing liquidity to the markets. We are headquartered in the home of the world’s
first stock market, Amsterdam, and we have offices in Miami, Mumbai and Hong Kong.
Today, we trade on the most prominent exchanges across Asia, the US, and Digital
Assets. Our vision is set on sustainable growth and collaboration across teams and
offices.`,
        website: "https://davincitrading.com/",
      },
    ],
  },
];
