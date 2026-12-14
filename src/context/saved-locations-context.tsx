// oxlint-disable max-lines-per-function
import { apiBase } from '@/helpers/api';
import { getAvgTemp, sleep } from '@/helpers/utils';
import { UnitToValue } from '@/helpers/weather-info';
import useLocalStorage from '@/hooks/useLocalStorage';
import type { SavedLocation } from '@/types/global-types';
import React, { createContext, useEffect, useReducer } from 'react';

export const SAVED_LOCATIONS_ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  PATCH: 'PATCH',
  RELOAD: 'RELOAD',
  SYNC_DATA: 'SYNC_DATA',
} as const;

type State = SavedLocation[];

type ContextValue = {
  savedLocations: State;
  reloadSavedLocation: (id: string) => void;
  isAlreadyExist: (name: string) => boolean;
  dispatch: React.ActionDispatch<[action: Action]>;
};
type Action =
  | {
      type: 'ADD';
      value: Pick<SavedLocation, 'name' | 'latitude' | 'longitude' | 'units' | 'weather'>;
    }
  | {
      type: 'REMOVE';
      value: string;
    }
  | {
      type: 'PATCH';
      value: {
        id: string;
        payload: Partial<SavedLocation>;
      };
    }
  | {
      type: 'RELOAD';
      value: string;
    }
  | {
      type: 'SYNC_DATA';
      value: SavedLocation[];
    };

export const SavedLocationsContext = createContext<ContextValue | null>(null);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case SAVED_LOCATIONS_ACTIONS.ADD: {
      return [
        ...state,
        {
          id: Date.now().toString(),
          status: 'idle',
          ...action.value,
        },
      ];
    }
    case SAVED_LOCATIONS_ACTIONS.REMOVE: {
      return state.filter((loc) => loc.id !== action.value);
    }
    case SAVED_LOCATIONS_ACTIONS.PATCH: {
      return state.map((loc) => {
        if (loc.id !== action.value.id) return loc;
        return {
          ...loc,
          ...action.value.payload,
        };
      });
    }
    case SAVED_LOCATIONS_ACTIONS.RELOAD: {
      return state.map((loc) => {
        if (loc.id !== action.value) return loc;

        return {
          ...loc,
          status: 'loading',
        };
      });
    }
    case SAVED_LOCATIONS_ACTIONS.SYNC_DATA: {
      return action.value;
    }
    default:
      return state;
  }
}

export function SavedLocationsProvider({ children }: { children: React.ReactNode }) {
  const { getItem, setItem } = useLocalStorage<Pick<ContextValue, 'savedLocations'>>();
  const [savedLocations, dispatch] = useReducer(reducer, getItem('savedLocations') || []);

  const reloadSavedLocation = async (id: string) => {
    const forecastController = new AbortController();
    dispatch({ type: SAVED_LOCATIONS_ACTIONS.RELOAD, value: id });

    await sleep(1000);

    const data = savedLocations.find((loc) => loc.id === id);
    if (!data) return;

    const { latitude, longitude, units } = data;
    const forecastData = await apiBase.getForecast(
      {
        latitude,
        longitude,
        temperature_unit: UnitToValue[units],
        forecast_days: 1,
        daily: ['temperature_2m_max', 'temperature_2m_min', 'weather_code'],
      },
      forecastController.signal,
    );

    if ('error' in forecastData) {
      dispatch({
        type: SAVED_LOCATIONS_ACTIONS.PATCH,
        value: {
          id,
          payload: {
            status: 'error',
            error: forecastData.reason,
          },
        },
      });
      return;
    }

    dispatch({
      type: SAVED_LOCATIONS_ACTIONS.PATCH,
      value: {
        id,
        payload: {
          status: 'success',
          weather: {
            temp: getAvgTemp(
              forecastData.daily.temperature_2m_max[0],
              forecastData.daily.temperature_2m_min[0],
            ),
            fetchedAt: Date.now(),
            code: forecastData.daily.weather_code[0],
          },
        },
      },
    });
  };
  const isAlreadyExist = (name: string) => {
    return savedLocations.some((loc) => loc.name.toLowerCase() === name.toLowerCase());
  };

  useEffect(() => {
    const syncChanges = () => {
      setItem('savedLocations', savedLocations);
    };
    syncChanges();
  }, [savedLocations, setItem]);

  return (
    <SavedLocationsContext
      value={{ savedLocations, reloadSavedLocation, isAlreadyExist, dispatch }}
    >
      {children}
    </SavedLocationsContext>
  );
}
