'use client';

import { useEffect } from 'react';
import initAdmin from '../lib/initAdmin';

export default function AdminOrders() {
  useEffect(() => initAdmin(), []);

  return (
    <div className="wrap">
      <h1>Admin · Orders</h1>
      <div className="sub">Change an order&apos;s status and press Update — the customer sees it under Account → My Orders.</div>
      <div id="list" />
    </div>
  );
}
