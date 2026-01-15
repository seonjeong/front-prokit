import { BrowserRouter as Router, Routes, Route } from 'react-router';

import { routes } from './routes';

export function AppRoutes() {
  return (
    <Router>
      <Routes>
        {routes.map((route) => {
          return <Route path={route.path} element={route.element} />;
        })}
      </Routes>
    </Router>
  );
}
