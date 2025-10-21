import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div>
        <Link to={"/about"}>About</Link>
        <div>
          <p>Hello, I'm an indie app developer based in Mongolia!</p>
        </div>
        <div>
          <h1>Bilegdemberel Ochirbat</h1>
          <p>Digital Craftsman (Artist/ Developer/ Designer)</p>
        </div>
        <div>
          <h2>Work</h2>
          <p>
            Takuya is a freelance and a full-stack developer based in Osaka with
            a passion for building digital services/stuff he wants. He has a
            knack for all things launching products, from planning and designing
            all the way to solving real-life problems with code. When not
            online, he loves hanging out with his camera. Currently, he is
            living off of his own product called Inkdrop. He publishes content
            for marketing his products and his YouTube channel called "Dev as
            Life" has more than 100k subscribers.
          </p>
          <button>My portfolio</button>
        </div>
        <div>
          <h2>My Bio</h2>
          <p>
            1984Born in Osaka (大阪), Japan. <br />
            2010Completed the Master's Program in the Graduate School of
            Information Science at Nara Institute of Science and Technology
            (奈良先端科学技術大学院大学情報科学研究科修士課程) <br />
            2010Worked at Yahoo! Japan (ヤフー株式会社入社) <br />
            2012 to presentWorking as a freelancer
          </p>
          <div>
            <h2>I love</h2>
            <p>
              Art, Music, Drawing, Playing Drums, Photography, Leica, Machine
              Learning
            </p>
          </div>
          <div>
            <h2>On the Web</h2>
            <Link to={"/craftzdog"}>Craftzdog</Link>;<br />
            <Link to={"/inkdrop"}>Inkdrop</Link> ;
          </div>
          <div>
            <h2>Newsletter</h2>
            <p>
              Join me on a behind-the-scenes coding journey. Weekly updates on
              projects, tutorials, and videos
            </p>
          </div>
          <button>Sign up my newsletter here</button>
        </div>
      </div>
    </div>
  );
}
