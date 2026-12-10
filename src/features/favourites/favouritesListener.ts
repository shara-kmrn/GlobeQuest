import { createListenerMiddleware } from '@reduxjs/toolkit';
import { favouritesActions } from './favouritesSlice';
import { favouritesStorage, InvalidFavouritesDataError } from './favouritesStorage';
import type { FavouritesState } from './favouritesTypes';

export function createFavouritesListener(storage = favouritesStorage) {
  const listener = createListenerMiddleware<{ favourites: FavouritesState }>();
  const pending = new Map<number, Promise<void>>();

  // Serialize reads as well as writes: signing back in must wait for earlier saves.
  function enqueue<T>(userId: number, operation: () => Promise<T>): Promise<T> {
    const result = (pending.get(userId) ?? Promise.resolve()).then(operation);
    const tail = result.then(() => undefined, () => undefined);
    pending.set(userId, tail);
    void tail.then(() => {
      if (pending.get(userId) === tail) pending.delete(userId);
    });
    return result;
  }

  listener.startListening({
    predicate: (_action, { favourites: current }, { favourites: previous }) =>
      current.hydration === 'loading' && (
        current.session?.requestId !== previous.session?.requestId || previous.hydration !== 'loading'
      ),
    effect: async (_action, { dispatch, getState }) => {
      const { session } = getState().favourites;
      if (!session) return;
      try {
        const favourites = await enqueue(session.userId, () => storage.load(session.userId));
        dispatch(favouritesActions.restoreFavourites({ ...session, favourites }));
      } catch (error) {
        dispatch(favouritesActions.hydrationFailed({
          ...session,
          error: error instanceof InvalidFavouritesDataError
            ? 'The saved favourites data could not be read. It has been kept in storage.'
            : 'Could not load favourites from this device. Try again.',
        }));
      }
    },
  });

  listener.startListening({
    predicate: (_action, { favourites: current }, { favourites: previous }) =>
      current.persistence === 'saving' && current.revision !== previous.revision,
    effect: async (_action, { dispatch, getState }) => {
      const { session, byCode, revision } = getState().favourites;
      if (!session) return;
      const favourites = Object.values(byCode);
      try {
        await enqueue(session.userId, () => storage.save(session.userId, favourites));
        dispatch(favouritesActions.saveFinished({ ...session, revision }));
      } catch {
        dispatch(favouritesActions.saveFinished({
          ...session, revision, error: 'Your latest changes could not be saved to this device.',
        }));
      }
    },
  });

  return listener;
}
