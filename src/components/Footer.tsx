import { ReactNode } from 'react';
import apple from '../assets/apple.svg';
import googlePlay from '../assets/google-play.svg';
import twitchLight from '../assets/twitch-light.svg';
import twitterLight from '../assets/twitter-light.svg';
import instagramLight from '../assets/instagram-light.svg';
import twitchDark from '../assets/twitch-dark.svg';
import twitterDark from '../assets/twitter-dark.svg';
import instagramDark from '../assets/instagram-dark.svg';

const socials = {
  dark: [twitchLight, twitterLight, instagramLight],
  light: [twitchDark, twitterDark, instagramDark],
};

const links = [
  { name: 'Twitch', href: 'https://www.twitch.tv/cashapp' },
  { name: 'Twitter', href: 'https://twitter.com/cashapp' },
  { name: 'Instagram', href: 'https://www.instagram.com/cashapp' },
];

type Props = {
  theme: 'dark' | 'light';
  children?: ReactNode;
};

export default function Footer({ theme, children }: Props) {
  return (
    <footer className={`footer footer--${theme}`}>
      <div className="footer__stores">
        <a className="store store--apple" href="https://apps.apple.com/app/cash-app/id711923939">
          <img src={apple} alt="" />
          <span>App Store</span>
        </a>
        <a className="store" href="https://play.google.com/store/apps/details?id=com.squareup.cash">
          <img src={googlePlay} alt="" />
          <span>Google Play</span>
        </a>
      </div>
      {children}
      <p className="footer__policy">
        Brokerage services by Cash App Investing LLC, member FINRA / SIPC.
        <br />
        See our BrokerCheck. Investing involves risk; you may lose money. Bitcoin trading offered by
        Cash App. Cash App Investing does not trade bitcoin and Cash App is not a member of FINRA or
        SIPC. Cash App facilitates banking services through Sutton Bank and Lincoln Savings Bank,
        Members FDIC.
      </p>
      <div className="footer__socials">
        {links.map((link, i) => (
          <a key={link.name} href={link.href} aria-label={link.name}>
            <img src={socials[theme][i]} alt="" />
          </a>
        ))}
      </div>
    </footer>
  );
}
