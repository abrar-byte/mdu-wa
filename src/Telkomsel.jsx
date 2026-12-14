import React, { useLayoutEffect, useRef, useState } from 'react';
import { toBlob } from 'html-to-image';
import { ArrowDownToLine, LoaderCircle, MessageSquare } from 'lucide-react';
import { today, formatChatDate, normalizeTelkomselNumber, validateTelkomselNumber } from './telkomsel-message';
import profile from './assets/telkomsel-profile.jpg';

function ChatImage({ imageRef, name, date, quota, number }) {
  return <div ref={imageRef} className="telkomsel-chat" aria-label="Gambar chat Telkomsel">
    <div className="telkomsel-group">
      <div className="telkomsel-bubble">Hai, {name}. Perkenalkan, saya Elin, Customer Service Telkomsel yang siap melayani sepenuh hati.</div>
      <div className="telkomsel-bubble">Terkait pengisian paket kami bantu cek terlebih dulu ya Kak.</div>
      <div className="telkomsel-bubble">Kami masih membutuhkan waktu, mohon kesediaannya menunggu sebentar ya Kak.</div>
      <img className="telkomsel-avatar" src={profile} alt=""/>
    </div>
    <div className="telkomsel-group">
      <div className="telkomsel-bubble">Terima kasih ya Kak sudah berkenan menunggu. Kami cek pada tanggal {formatChatDate(date)} sudah berhasil aktif {quota} masuk dinomor {number || '…'} ya Kak. Semoga membantu.</div>
      <img className="telkomsel-avatar" src={profile} alt=""/>
    </div>
  </div>;
}

export default function Telkomsel() {
  const [name, setName] = useState('Kak Amanda');
  const [date, setDate] = useState(today);
  const [quota, setQuota] = useState('paket 50GB 28 Hari');
  const [input, setInput] = useState('');
  const [exporting, setExporting] = useState(false);
  const [status, setStatus] = useState('');
  const [size, setSize] = useState({ scale: 1, height: 288 });
  const imageRef = useRef(null);
  const frameRef = useRef(null);
  const number = normalizeTelkomselNumber(input);
  const numberError = validateTelkomselNumber(input);
  const error = numberError || (!name.trim() ? 'Isi nama penerima.' : '') || (!quota.trim() ? 'Isi kuota paket.' : '') || (!date ? 'Pilih tanggal.' : '');

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      setSize({ scale: Math.min(1, frameRef.current.clientWidth / 810), height: imageRef.current.offsetHeight });
    });
    observer.observe(frameRef.current);
    observer.observe(imageRef.current);
    return () => observer.disconnect();
  }, []);

  function update(setter) {
    return event => { setter(event.target.value); setStatus(''); };
  }

  async function download() {
    if (error || exporting) return;
    setExporting(true);
    setStatus('');
    try {
      await document.fonts.ready;
      await imageRef.current.querySelector('img').decode();
      const blob = await toBlob(imageRef.current, { pixelRatio: 3, cacheBust: true });
      if (!blob) throw new Error('PNG tidak dapat dibuat.');
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `pesan-telkomsel-${number}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setStatus('Gambar PNG berhasil dibuat. Periksa unduhanmu.');
    } catch {
      setStatus('Gambar belum berhasil diunduh. Silakan coba lagi.');
    } finally {
      setExporting(false);
    }
  }

  return <div className="telkomsel-page">
    <header className="telkomsel-header"><a className="brand" href="/telkomsel"><MessageSquare size={22}/> Telkomsel Wa Generator</a><nav aria-label="Pilih generator"><a href="/">Tri</a><a href="/telkomsel" aria-current="page">Telkomsel</a></nav></header>
    <main className="telkomsel-main">
      <div className="telkomsel-intro"><p className="telkomsel-eyebrow">GENERATOR GAMBAR CHAT</p><h1 className="brand">Pesan Telkomsel, siap dibagikan.</h1><p>Sesuaikan isi pesan, lihat pratinjau, lalu unduh gambarnya.</p></div>
      <div className="telkomsel-workspace">
        <section className="telkomsel-panel" aria-labelledby="telkomsel-editor-title">
          <h2 id="telkomsel-editor-title">Atur isi pesan</h2>
          <div className="telkomsel-fields">
            <label htmlFor="telkomsel-name">Nama<input id="telkomsel-name" maxLength={100} value={name} onChange={update(setName)} required/></label>
            <label htmlFor="telkomsel-date">Tanggal<input id="telkomsel-date" type="date" value={date} onChange={update(setDate)} required/><span>Di gambar: {formatChatDate(date)}</span></label>
            <label htmlFor="telkomsel-quota">Kuota<input id="telkomsel-quota" maxLength={200} value={quota} onChange={update(setQuota)} required/></label>
            <label htmlFor="telkomsel-number">Nomor<input id="telkomsel-number" type="text" inputMode="numeric" maxLength={30} autoComplete="off" placeholder="Masukkan nomor penerima" value={input} onChange={update(setInput)} aria-describedby="telkomsel-number-help telkomsel-number-error" aria-invalid={Boolean(input && numberError)} required/><span id="telkomsel-number-help">Awalan 0 ditambahkan otomatis jika nomor tidak diawali 0 atau 62.</span></label>
            {input && numberError && <p id="telkomsel-number-error" role="alert" className="telkomsel-error">{numberError}</p>}
            {input && !numberError && <p className="telkomsel-number-result">Nomor di gambar: <strong>{number}</strong></p>}
          </div>
        </section>
        <section className="telkomsel-panel telkomsel-preview" aria-labelledby="telkomsel-preview-title">
          <div className="telkomsel-preview-heading"><h2 id="telkomsel-preview-title">Pratinjau gambar</h2><span>PNG · Resolusi 3×</span></div>
          <div className="telkomsel-stage"><div ref={frameRef} className="telkomsel-preview-frame" style={{ height: size.height * size.scale }}><div style={{ width: 810, transform: `scale(${size.scale})`, transformOrigin: 'top left' }}><ChatImage imageRef={imageRef} name={name.trim()} date={date} quota={quota.trim()} number={number}/></div></div></div>
          <div className="telkomsel-download"><p>{error || 'Gambar siap diunduh.'}</p><button type="button" onClick={download} disabled={Boolean(error) || exporting}>{exporting ? <LoaderCircle size={17} className="animate-spin"/> : <ArrowDownToLine size={17}/>} {exporting ? 'Menyiapkan…' : 'Unduh PNG'}</button></div>
          <p className="telkomsel-status" role="status" aria-live="polite">{status}</p>
        </section>
      </div>
      <p className="telkomsel-privacy">Gambar dibuat langsung di browser. Data isian tetap di perangkatmu.</p>
    </main>
  </div>;
}
