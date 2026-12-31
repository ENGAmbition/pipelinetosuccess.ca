import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { PipeHome } from "@/components/PipeHome";
import { ProgramPicker } from "@/components/ProgramPicker";
import { Word } from "@/components/Word";
import { MAILING_LIST, QUOTES, ROLE_FORM, ROLES, VALUES } from "@/content/home";

function Hero() {
  return (
    <section className="hero royal">
      <h1>
        <Word>Pipeline</Word>
        <Loader />
      </h1>
      <div className="under">
        <p className="lead">
          Get from class to the clinic, the lab and the MCAT.
        </p>
        <a className="button" href="#programs">
          Pick a program
        </a>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section className="programs white" id="programs">
      <h2>Where do you want to go?</h2>
      <ProgramPicker />
    </section>
  );
}

function About() {
  return (
    <section className="about blue" id="about">
      {VALUES.map((value) => (
        <Word key={value}>{value}</Word>
      ))}
      <p className="lead">
        By Gryphons, for Gryphons. We&apos;re an official student organization
        at Guelph, and we get you real experience before you graduate.
      </p>
    </section>
  );
}

function Quotes() {
  return (
    <section className="quotes cream">
      {QUOTES.map(({ text, from }) => (
        <figure key={from}>
          <blockquote className="lead">&quot;{text}&quot;</blockquote>
          <figcaption>{from}</figcaption>
        </figure>
      ))}
    </section>
  );
}

function Team() {
  return (
    <section className="team light" id="team">
      <h2>Help us run it</h2>
      <ul>
        {ROLES.map(({ name, text }) => (
          <li key={name}>
            <h3>{name}</h3>
            <div>
              <p>{text}</p>
              <a
                className="button small dark"
                href={ROLE_FORM}
                aria-label={`Apply for ${name}`}
              >
                Apply
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SignUp() {
  return (
    <section className="end royal">
      <div>
        <h2>Hear about it first</h2>
        <p className="lead">
          New sessions and openings, straight to your inbox.
        </p>
        <a className="button" href={MAILING_LIST}>
          Join the mailing list
        </a>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="pipe-page">
      <PipeHome />
      <Nav />
      <main>
        <Hero />
        <Programs />
        <About />
        <Quotes />
        <Team />
        <SignUp />
      </main>
      <Footer />
    </div>
  );
}
