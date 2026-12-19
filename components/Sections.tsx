import { Download, Linkedin, Mail, Phone } from "lucide-react";
import { Portrait } from "./Portrait";
import { Metrics, Skills } from "./Interactive";
import { email, linkedin, resume, timeline } from "./content";

function Resume() {
  return (
    <a className="button secondary" download href={resume}>
      <Download size={18} />
      Download résumé
    </a>
  );
}

export function Hero() {
  return (
    <>
      <section className="hero wrap" id="home" data-section>
        <div className="intro">
          <div className="kicker">Sales &amp; Business Development</div>
          <h1>
            I build
            <br />
            relationships that
            <br />
            drive{" "}
            <span>
              revenue.
              <svg
                aria-hidden="true"
                viewBox="0 0 320 23"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 19C70 -1 238 -7 317 14Q321 16 316 17C211 5 99 9 4 22Q0 22 2 19"
                  fill="currentColor"
                />
              </svg>
            </span>
          </h1>
          <p>
            I’m <strong>Salim El Khishin</strong>, a sales professional and UC
            San Diego graduate. I turn cold conversations into qualified
            opportunities and help customers feel confident in their decisions.
          </p>
          <div className="actions flex flex-wrap items-center">
            <a className="button primary" href="#projects">
              View my work
            </a>
            <Resume />
          </div>
        </div>
        <Portrait />
      </section>
      <Metrics />
    </>
  );
}

export function About() {
  return (
    <section id="about" data-section className="about block-section">
      <div className="wrap">
        <div className="story grid md:grid-cols-2 items-center">
          <div className="scene">
            <img
              src="/salim-event.webp"
              width="979"
              height="1469"
              alt="Salim at an indoor event"
              loading="lazy"
            />
          </div>
          <div>
            <div className="kicker">About me</div>
            <h2 className="title">Business runs in my family.</h2>
            <p>
              I grew up in a multilingual household in Dubai. My father ran a
              business, just as his father had. As a curious, competitive kid, I
              wanted to know why a customer would choose one company over
              another.
            </p>
            <p>
              That question followed me to UC San Diego, where I studied
              International Business and Psychology. At Flex Power, I got to ask
              it at people’s front doors.
            </p>
            <p>
              I like the direct connection between performance and pay. What I
              enjoy most about selling is watching someone go from being unsure
              to feeling good about their decision.
            </p>
            <p>
              Outside work, I climb, lift weights, play soccer and travel. I’m
              happiest when I’m learning something new.
            </p>
          </div>
        </div>
        <div className="thinking grid md:grid-cols-2">
          <div>
            <h3>How I think</h3>
            <p>
              <strong>Compete with yesterday.</strong> I track the conversations
              that turn into appointments. If a question works better, I want to
              understand why.
            </p>
            <p>
              <strong>Own the follow-up.</strong> Whether it’s a homeowner
              waiting for an answer or a teammate waiting for my research, I
              write down what I promised and when it’s due.
            </p>
          </div>
          <div>
            <h3>Skills &amp; tools</h3>
            <Skills />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" data-section className="block-section wrap">
      <div className="journey grid md:grid-cols-2">
        <div>
          <div className="kicker">Experience &amp; education</div>
          <h2 className="title">My path to sales.</h2>
          <Resume />
        </div>
        <ol>
          {timeline.map(([date, name, story]) => (
            <li key={name}>
              <div className="meta">{date}</div>
              <h3>{name}</h3>
              <p>{story}</p>
            </li>
          ))}
        </ol>
      </div>
      <figure>
        <blockquote>
          “In his time at the University of Barcelona, Salim has proven himself
          to be a good student, responsible, and attentive to the many deadlines
          in the program, something I particularly appreciate.”
        </blockquote>
        <figcaption>
          <strong>Prof. Juana Maria Rodriguez</strong>
          <span>UCEAP Faculty Director, Spain</span>
        </figcaption>
      </figure>
    </section>
  );
}

export function Contact() {
  return (
    <section data-section id="contact" className="contact">
      <div className="wrap grid md:grid-cols-2 items-center">
        <div>
          <div className="kicker">Contact</div>
          <h2 className="title">Let’s talk.</h2>
          <p>
            I’m interested in sales teams with a product I can believe in,
            ambitious targets and room to grow. What are you building?
          </p>
        </div>
        <div className="contact-links">
          <a href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
          <a href="tel:+19499817278">
            <Phone />
            (949) 981-7278
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin />
            LinkedIn
          </a>
          <a href={resume} download>
            <Download />
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}
