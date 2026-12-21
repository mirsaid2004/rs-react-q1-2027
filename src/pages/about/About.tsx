import Card from '@/components/Card';
import { paths } from '@/helper/route-paths';
import { Link } from 'react-router';

function About() {
  return (
    <Card size="big" bgColor="primary" className="about">
      <h2>Character Catalog</h2>
      <p>
        A compact single-page catalog powered by the Rick and Morty API, demonstrating nested router
        outlets with search, pagination, and an inline character detail panel.
      </p>

      <div className="about__cards">
        <Card bgColor="secondary" className="about__cards--author">
          <span>Author</span>
          <h3>Mirdaid Mirakhmedov</h3>
          <span>@M_DEV · Frontend Track</span>
        </Card>
        <Card bgColor="secondary" className="about__cards--course">
          <span>Course</span>
          <h3>Modern React & Routing</h3>
          <Link to={'https://rs.school/courses/reactjs'}>Open course syllabus ➜</Link>
        </Card>
      </div>

      <div className="about__footer">
        <Link to={paths.characters} className="about__footer__link--characters">
          Back to characters
        </Link>{' '}
        <br />
        <Link to={paths.notFound} className="about__footer__link--404">
          Preview 404 route →
        </Link>
      </div>
    </Card>
  );
}

export default About;
