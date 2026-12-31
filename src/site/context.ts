import { createContext, useContext } from 'react';
import { bundledSite } from './bundled';
import type { SiteData } from './types';

export const SiteDataContext = createContext<SiteData>(bundledSite);

/** The site's content: the BFF's sections where it served them, bundled otherwise. */
export const useSiteData = (): SiteData => useContext(SiteDataContext);
