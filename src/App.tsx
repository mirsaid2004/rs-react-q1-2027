import Header from './widgets/header';
import Weather from './widgets/weather';
import SavedLocations from './widgets/saved-locations';

export function App() {
  return (
    <main>
      <Header />
      <section className="main__section">
        <Weather />
        <SavedLocations />
      </section>
    </main>
  );
}
