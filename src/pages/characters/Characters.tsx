import { Outlet } from 'react-router';
import CharactersHeader from './CharactersHeader';
import CharactersList from './CharactersList';
import useCharacters from './useCharacters';

function Characters() {
  const { data, fetching } = useCharacters();
  return (
    <section className="characters">
      <CharactersHeader fetching={fetching} />

      <div className="characters__content">
        <CharactersList data={data} fetching={fetching} />
        <Outlet />
      </div>
    </section>
  );
}

export default Characters;
