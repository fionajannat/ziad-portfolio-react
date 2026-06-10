function Projects() {
  return (
    <>
      <p>
        <span className="prompt">ziad@portfolio:</span>
        <span className="path">~</span>
        <span className="command">$ cd projects</span>
      </p>
      <div className="section">
        <p>
          💡 <strong>Extension Activity Monitor</strong>-Monitor activities of
          other installed extensions in Firefox
          <br />
          <span className="work-date">May 2020</span> <br />
          → Privileged Firefox extension that uses the privileged “activityLog”
          API to monitor the activities of the other installed extensions in
          Firefox.
          <br />
          → Written in Vanilla JavaScript from scratch.
          <br />
          → Jest is used for unit testing.
          <br />→ Travis and Codecov are used for continuous integration and
          code test coverage respectively.
        </p>
      </div>

      <div className="section">
        <p>
          💡 <strong>Legal Aid</strong>-A cross platform application for
          legal/law support <br />
          (🏆 Intra-university champion)
          <br />
          <span className="work-date">Feb 2019 - 2020</span> <br />
          → Legal/Law support from legal experts, connect & book appointments
          with lawyers etc.
          <br />
          → Supported the Web and Android platform.
          <br />→ <strong>Tech stack</strong>: React Native, Redux, Node.js and
          Firebase.
        </p>
      </div>

      <div className="section">
        <p>
          💡 <strong>Easy Project Management Tool</strong>-A desktop application
          to manage one’s personal/office projects
          <br />
          <span className="work-date">March 2019</span> <br />
          → Manage projects by creating projects & tasks, assigning works to
          employees, managing deadlines, tracking work progress, adding task
          dependencies etc.
          <br />
          → Developed with Java and JavaFx.
          <br />→ Database configured: MSSQL, MySQL.
        </p>
      </div>
    </>
  );
}
export default Projects;
