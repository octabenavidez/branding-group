import { Route, Switch } from "wouter";
import Layout from "./components/layout/Layout";
import ScrollToTop from "./components/common/ScrollToTop";

import Home from "./pages/Home";
import ServiceDetail from "./pages/ServiceDetail";
import ProjectDetail from "./pages/ProjectDetail";

/**
 * Main Application Component.
 * Handles routing and global layout.
 *
 * @returns {JSX.Element} Rendered component.
 */
function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/service/:slug" component={ServiceDetail} />
        <Route path="/service/:slug/:project" component={ProjectDetail} />
      </Switch>
    </Layout>
  );
}

export default App;
