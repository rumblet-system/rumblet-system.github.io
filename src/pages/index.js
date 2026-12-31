import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const description =
  'Rumblet is a lightweight, open-source add-on that brings modern rumble to retro game controllers, wirelessly and without hardware modifications.';

const products = [
  {title: 'Rumblet Dock', to: '/docs/design/dock'},
  {title: 'Rumblet Puck', to: '/docs/design/puck'},
  {title: 'Rumblet Studio', to: '/docs/design/studio'},
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout description={description}>
      <header className={clsx('hero hero--primary', styles.hero)}>
        <div className="container">
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <Link className="button button--secondary button--lg" to="/docs">
            Get Started
          </Link>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <p className={styles.intro}>{description}</p>
        <div className="row">
          {products.map(({title, to}) => (
            <div key={to} className="col col--4 margin-bottom--lg">
              <Link className={clsx('card padding--lg', styles.card)} to={to}>
                <Heading as="h2">{title}</Heading>
                <span>Learn more →</span>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
