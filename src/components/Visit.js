import { site } from '../data/site';
import Reveal from './Reveal';

export default function Visit() {
  return (
    <>
      <section id="visit" className="section visit">
        <div className="container visit__grid">
          <Reveal>
            <span className="kicker">Visit us</span>
            <h2 className="h2">
              Come hungry, <em>leave happy</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="info">
              <div>
                <dt>Address</dt>
                <dd>{site.address}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{site.phone}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{site.hours}</dd>
              </div>
            </dl>
            <a className="btn btn--solid" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <img src="/logo/china-bbq-logo.png" alt="" width="48" height="48" />
            <span>
              China BBQ <small>{site.nameZh}</small>
            </span>
          </div>
          <p>{site.tagline}</p>
          <p className="fine">© {new Date().getFullYear()} China BBQ · Islamabad</p>
        </div>
      </footer>
    </>
  );
}
