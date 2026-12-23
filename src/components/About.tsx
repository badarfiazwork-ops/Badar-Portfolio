export function About() {
  return (
    <section className="wrap about" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <p className="about-statement">
        I don’t treat work as a frontend task or a backend task. I try to understand the complete system first,
        question my own approach, and look for a better way to build it.
      </p>
      <div className="about-body">
        <p>
          I started on the frontend, with React and then Next.js. As the product grew I took on more of it: designing
          screens in Figma, building the mobile app, working on the backend, connecting the admin panel, and getting it
          all to production. That changed how I approach a problem.
        </p>
      </div>
      <p className="about-aside">
        I was born and raised in the United Arab Emirates and finished my computer science degree at The University of
        Lahore in 2026. Away from the screen, I ride and customize bikes.
      </p>
    </section>
  );
}
