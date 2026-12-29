import React, { Suspense, useEffect, useState } from "react";

const ClientOnly = ({ children, fallback = null }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  return isMounted ? (
    <Suspense fallback={fallback}>{children}</Suspense>
  ) : (
    fallback
  );
};

export default ClientOnly;
