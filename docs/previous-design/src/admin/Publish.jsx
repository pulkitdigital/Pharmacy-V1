import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { missingDetails, publicList, sellableQty } from '../lib/stock.js';
import { safeUrl, showDateTime } from '../lib/content.js';
import { useAction, useShop } from './ui.jsx';

export default function Publish() {
  const { api, medicines, content, publishedAt } = useShop();
  const [busy, run] = useAction(), [qr, setQr] = useState('');
  const missing = missingDetails(content), url = safeUrl(content.siteUrl) || location.origin + '/';
  const local = !content.siteUrl;
  useEffect(() => { QRCode.toDataURL(url, { width: 900, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#0b4f3cff' } }).then(setQr); }, [url]);
  const noRate = content.type === 'hospital' ? medicines.filter((m) => m.batches.some((b) => b.qty > 0 && !b.rate)).length : 0;
  return (
    <>
      <div className="no-print">
        <h1>Publish and QR code</h1>
        <p className="sub">Visitors see the list from the last time you published. Publish at least once a week.</p>
        <section className="notice good"><p><b>{medicines.length} medicines, {medicines.filter((m) => sellableQty(m) > 0).length} available</b><small>{publishedAt ? `Last published ${showDateTime(publishedAt)}` : 'Never published'}</small></p>
          <button className="btn" disabled={busy || !medicines.length} onClick={() => run(() => api.publishStock(publicList(medicines, content.type), content.type), 'Published')}>{busy ? 'Publishing' : 'Publish stock'}</button></section>
        <p className="sub">{content.type === 'hospital' ? 'Hospital pharmacy: purchase rate (PTR) and selling price (PTC) will be public.' : 'Medical store: purchase rates stay private. Visitors see MRP and stock.'}</p>
        {noRate > 0 && <section className="notice bad"><p><b>{noRate} medicines have no purchase rate</b><small>Their PTR will show as ₹0. Add the rate before publishing.</small></p></section>}
        {missing.length > 0 && <section className="notice bad"><p><b>Still missing from the website</b><small>{missing.join(', ')}</small></p></section>}
        <div className="title-row"><h2>Counter QR code</h2><button className="btn line small" onClick={() => window.print()} disabled={local}>Print poster</button></div>
        {local && <p className="error">Add the website address in Website content first. This code opens {url}</p>}
      </div>
      <section className="poster">
        <p className="poster-name">{content.name}</p>
        <p>Scan to see our licence, pharmacist and medicine stock</p>
        {qr && <img src={qr} alt={`QR code for ${url}`} />}
        <p className="poster-url">{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</p>
      </section>
    </>
  );
}
