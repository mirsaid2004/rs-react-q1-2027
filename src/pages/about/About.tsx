import Card from '@/components/Card';
import { Paths } from '@/helper/paths';
import { Link } from 'react-router';

function About() {
  return (
    <Card size="big" bgColor="primary" className="about">
      <h2>Fake Store api project</h2>
      <p>
        Simple fake store api project. Designed to illustrate state-management for product crud
        related operations, context api for light/dark mode implementations.
      </p>

      <div className="about__cards">
        <Card bgColor="secondary" className="about__cards--author">
          <span>Author</span>
          <h3>Mirdaid Mirakhmedov</h3>
          <span>@M_DEV · Frontend Track</span>
        </Card>
        <Card bgColor="secondary" className="about__cards--course">
          <span>Course</span>
          <h3>Modern React & State management</h3>
          <Link to={'https://rs.school/courses/reactjs'}>Open course syllabus ➜</Link>
        </Card>
      </div>

      <div className="about__footer">
        <Link to={Paths.main} className="about__footer__link--characters">
          Back to products
        </Link>{' '}
        <br />
        <Link to={Paths.notFound} className="about__footer__link--404">
          Preview 404 route →
        </Link>
      </div>
    </Card>
  );
}

export default About;
