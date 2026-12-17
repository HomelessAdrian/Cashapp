import Art from './Art';
import Footer from './Footer';
import Section from './Section';
import floor from '../assets/inv-floor.svg';
import rays from '../assets/inv-rays.svg';
import graph1 from '../assets/inv-graph-1.png';
import graph2 from '../assets/inv-graph-2.png';
import graph3 from '../assets/inv-graph-3.png';
import stocks from '../assets/inv-stocks.png';
import bitcoin from '../assets/inv-bitcoin.png';

export default function Investing() {
  return (
    <Section id="investing" label="Investing">
      <div className="investing__floor">
        <Art src={floor} x={0} y={0} />
        <Art src={graph3} x={1202} y={-118} w={656} h={386.5} />
      </div>
      <Art src={rays} x={0} y={-297} />
      <Art src={graph2} x={1111} y={123} w={849} h={411} />
      <Art src={graph1} x={-380} y={436} w={1024} h={283} />

      <div className="investing__text">
        <h2 className="investing__title">Investing</h2>
        <div className="copy copy--stocks">
          <h3>Stocks</h3>
          <p>
            Whether you’re an expert or just getting started, Cash App is the fastest and most
            accessible way to invest in stocks. Start now with as little as $1.
          </p>
        </div>
        <div className="copy copy--bitcoin">
          <h3>Bitcoin</h3>
          <p>
            Cash App is the fastest way to convert dollars to bitcoin. From your home screen, six taps
            are all it takes to stack sats, buy an entire bitcoin, or just see what it’s all about.
          </p>
        </div>
      </div>
      <Art src={stocks} x={484} y={252} w={160} h={344} />
      <Art src={bitcoin} x={722} y={254} w={160} h={346.89} />
      <Footer theme="light" />
    </Section>
  );
}
