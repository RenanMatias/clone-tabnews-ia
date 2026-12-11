"use client";

import { useState } from "react";

export default function LintError({ show }) {
  if (show) {
    const [count] = useState(0);
    return <span>{count}</span>;
  }

  return null;
}
