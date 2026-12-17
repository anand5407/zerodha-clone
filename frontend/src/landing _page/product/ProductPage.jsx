import { Fragment } from "react";
import Hero from "./Hero";
import RightSection from "./RightSection";
import LeftSection from "./LeftSection";
import Universe from "./Universe";

let rightSectiondata = [
  {
    imageUrl: "/kite.png",
    name: "Kite",
    desc: "Kite is a modern and easy-to-use trading platform designed for investors and traders. It provides a clean interface to buy and sell stocks, mutual funds, IPOs, and other financial products. Users can track their investments, monitor market prices, view charts, and manage their portfolio from a single platform.",
    tryDemo: "#",
    lernMore: "#",
    playStoreLink: "#",
    appStoreLink: "#",
  },

  {
    imageUrl: "/coin.png",
    name: "Coin",
    desc: "Coin is an online investment platform focused on helping users invest in direct mutual funds. It provides a simple interface to discover mutual funds, make investments, track portfolio performance, and manage investments conveniently. The platform is designed to make mutual fund investing simple and accessible for everyone.",
    tryDemo: "#",
    lernMore: "#",
    playStoreLink: "#",
    appStoreLink: "#",
  },

  {
    imageUrl: "/varsity.png",
    name: "Varsity mobile",
    desc: "Varsity is an educational platform that helps users learn about the stock market, trading, investing, and personal finance. It offers detailed lessons covering topics such as technical analysis, fundamental analysis, derivatives, mutual funds, and risk management. The content is presented in simple language to make financial education easier to understand.",
    tryDemo: "#",
    lernMore: "#",
    playStoreLink: "#",
    appStoreLink: "#",
  },
];

let leftSectiondata = [
  {
    imageUrl: "/console.png",
    name: "Console",
    desc: "Console gives you a clear view of your investments, reports, and portfolio performance in one place.",
    tryDemo: "#",
  },

  {
    imageUrl: "/kiteconnect.png",
    name: "Kite connect API",
    desc: "Sensibull helps traders analyse options strategies and make more informed decisions.",
    tryDemo: "#",
  },
];

export default function ProductPage() {
  return (
    <>
      <Hero />
      {rightSectiondata.map((rightData, index) => (
        <Fragment key={rightData.name}>
          <RightSection data={rightData} />
          {leftSectiondata[index] && (
            <LeftSection data={leftSectiondata[index]} />
          )}
        </Fragment>
      ))}
      <p className="mt-5 text-center text-muted">
        Want to know more about our tech? check out Zerodha tech.blog
      </p>
      <Universe />
    </>
  );
}
