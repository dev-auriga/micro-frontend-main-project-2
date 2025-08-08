import React, { Suspense } from "react";

const Common = React.lazy(() => import("common/App"));
// const Button = React.lazy(() => import("common/Button"));

const App = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <main>
      <h2>Project 2 Main Content</h2>
      <Common/>
    </main>
  </Suspense>
);

export default App;
