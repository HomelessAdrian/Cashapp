import Art from './Art';
import Section from './Section';
import payFloor from '../assets/pay-floor.svg';
import payPhone from '../assets/pay-phone.png';
import column from '../assets/pay-column.png';
import pillarLarge from '../assets/pay-pillar-large.png';
import pillarSmall from '../assets/pay-pillar-small.png';
import pillar from '../assets/pay-pillar-medium.png';
import cubes from '../assets/bank-cubes.png';
import monster from '../assets/bank-monster.png';
import track1 from '../assets/bank-track-1.png';
import bankPhone from '../assets/bank-phone.png';
import ramp1 from '../assets/bank-ramp-1.png';
import ramp2 from '../assets/bank-ramp-2.png';
import stairs1 from '../assets/bank-stairs-1.png';
import stairs2 from '../assets/bank-stairs-2.png';
import track2 from '../assets/bank-track-2.png';
import tube from '../assets/bank-tube.png';
import hole from '../assets/bank-hole.png';
import bankColumn from '../assets/bank-column.png';
import boostStairs1 from '../assets/boost-stairs-1.png';
import boostStairs2 from '../assets/boost-stairs-2.png';
import card from '../assets/boost-card.png';
import coffee from '../assets/boost-coffee.png';
import hand from '../assets/boost-hand.png';
import boostPhone from '../assets/boost-phone.png';
import shoe from '../assets/boost-shoe.png';
import burger from '../assets/boost-burger.png';

export function Payments() {
  return (
    <Section id="payments" label="Payments">
      <Art src={payFloor} x={0} y={433} />
      <div className="copy copy--payments">
        <h2>Payments</h2>
        <p>
          Send and receive money with anyone, donate{' '}
          <br />
          to an important cause, or tip professionals.{' '}
          <br />
          Just enter a $cashtag, phone number, or{' '}
          <br />
          scan their&nbsp; QR code to pay.
        </p>
      </div>
      <Art src={payPhone} x={306} y={116} w={750} h={431.54} />
      <Art src={column} x={573} y={205} w={810} h={497.54} />
      <Art src={pillarLarge} x={638} y={332} w={210} h={333.31} />
      <Art src={pillarSmall} x={259} y={560} w={135} h={131.32} />
      <Art src={pillar} x={150} y={471} w={172} h={253.73} />
      <Art src={pillar} x={511} y={459} w={172} h={253.73} />
      <Art src={pillar} x={658} y={566} w={172} h={253.73} />
      <Art src={pillar} x={975} y={327} w={172} h={253.73} />
      <Art src={column} x={-623} y={349} w={810} h={497.54} />
      <Art src={column} x={295} y={327} w={810} h={497.54} />
    </Section>
  );
}

export function Banking() {
  return (
    <Section id="banking" label="Banking">
      <Art src={cubes} x={853} y={517} w={240} h={139.12} />
      <Art src={monster} x={1178} y={607} w={120} h={79.66} />
      <Art src={track1} x={354} y={165} w={270} h={166.38} />
      <Art src={bankPhone} x={508} y={171} w={350} h={407.99} />
      <Art src={ramp1} x={789} y={213} w={280} h={187.35} />
      <Art src={ramp2} x={157} y={511} w={300} h={194.48} />
      <Art src={stairs1} x={1153} y={283} w={90} h={247} />
      <Art src={stairs2} x={57} y={414} w={80} h={222.78} />
      <Art src={track2} x={939} y={16} w={250} h={160.42} />
      <Art src={tube} x={489} y={628} w={150} h={156.92} />
      <Art src={hole} x={-60} y={0} w={380} h={159.92} />
      <Art src={hole} x={728} y={706} w={380} h={159.92} />
      <Art src={bankColumn} x={74} y={105} w={130} h={199.81} />
      <div className="copy copy--banking">
        <h2>Banking</h2>
        <p>
          Receive your paycheck, tax returns, and{' '}
          <br />
          other direct deposits up to two days early{' '}
          <br />
          using your Cash App routing{' '}
          <br />
          and account number.
        </p>
      </div>
    </Section>
  );
}

export function CashCard() {
  return (
    <Section id="boost" label="Cash Card & Boost">
      <Art src={boostStairs1} x={437} y={-10} w={1050} h={897.71} />
      <Art src={boostStairs2} x={-171} y={162} w={550} h={725.83} />
      <Art src={card} x={976} y={212} w={80} h={134.49} />
      <Art src={coffee} x={978} y={534} w={80} h={100.87} />
      <Art src={hand} x={1088} y={92} w={75} h={93.46} />
      <Art src={boostPhone} x={558} y={149} w={250} h={508.93} />
      <Art src={shoe} x={1246} y={402} w={100} h={80.22} />
      <Art src={burger} x={882} y={389} w={70} h={92.62} />
      <div className="copy copy--boost">
        <h2>
          Cash Card
          <br />
          &amp; Boost
        </h2>
        <p>
          The Cash Card is a free, customizable debit card that lets you pay online and in stores.
          It’s the only way to get Boosts—instant discounts that work at places where you want to
          spend.
        </p>
      </div>
    </Section>
  );
}
