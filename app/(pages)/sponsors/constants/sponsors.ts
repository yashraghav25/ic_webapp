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
  // {
  //   title: "Platinum Sponsor",
  //   sponsors: [
  //     {
  //       name: "Jane Street",
  //       logo: "/sponsors/jane-street.png",
  //       description: `Jane Street is a global proprietary trading firm with offices in New York, London, Hong Kong, Amsterdam, and Chicago. We trade a wide range of asset classes on more than 200 venues in 45 countries. Our mission is to be the best liquidity provider in the world, using cutting-edge technology, deep quantitative research, and a collaborative culture to solve complex problems.`,
  //       website: "https://www.janestreet.com",
  //     },
  //   ],
  // },
];
