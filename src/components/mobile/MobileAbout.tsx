import { Art, box, Title } from "./Art";

export default function MobileAbout() {
  return (
    <section className="m-sec" id="about" style={{ height: box(0, 640).top }}>
      <Title name="about" width={140} label="About me" id="m-about-title" style={box(34, 104)} />

      <div className="m-robot" style={box(225.95, 78, 159.3, 314.7)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/robot.png" alt="Armoured robot in a kimono" />
      </div>
      <i className="m-diamond" style={box(373.63, 380.95, 23.5, 23.5)} aria-hidden="true" />

      <Art src="hero-base.svg" cx={272} cy={560.86} w={227.31} h={114.36} />
      <Art src="hero-panel.svg" cx={193.97} cy={463.05} w={365.27} h={321.92} />
      <Art src="quote.svg" cx={35.82} cy={326.47} w={19.74} h={14.43} transform="rotate(180deg)" />
      <Art src="hero-line.svg" cx={159.46} cy={325.62} w={200.72} h={1.96} />

      <p className="m-name" style={box(59.1, 354, 200)} aria-hidden="true">
        MANAV R.<br />ADWANI
      </p>
      <div className="m-bio" style={box(59.1, 403, 292)}>
        <p>Full Stack · Cloud &amp; DevOps · Freelancer · Entrepreneurship</p>
        <p>I like building things, exploring ideas, and figuring out how things work.</p>
        <p>Always experimenting. Always learning.</p>
      </div>
    </section>
  );
}
