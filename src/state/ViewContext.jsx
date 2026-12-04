// Phone / Desktop view switch. Shared file: don't edit it on a page branch.
//
// The switch sets <html data-view="phone|desktop">; the CSS does the rest:
//   - phone:   household and grower pages sit in the phone frame (the default)
//   - desktop: on screens 720 px and wider, the frame opens up into a wide page.
//              Pass `wide` to <PhoneFrame> for pages with grids or two columns.
// On a real phone (< 720 px) the page is always the mobile layout.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'ekjot-view';
const ViewContext = createContext(null);

export function ViewProvider({ children }) {
  const [view, setView] = useState(() => (localStorage.getItem(STORAGE_KEY) === 'desktop' ? 'desktop' : 'phone'));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, view);
    document.documentElement.dataset.view = view;
  }, [view]);

  const value = useMemo(() => ({ view, setView }), [view]);
  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>;
}

export function useView() {
  const ctx = useContext(ViewContext);
  if (!ctx) throw new Error('useView() must be used inside <ViewProvider>');
  return ctx;
}
