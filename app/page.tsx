'use client';

import { useEffect, useRef, useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Paso 0: Inicio
// Paso 1: Fecha y hora
// Paso 2: Elegir plan
// Paso 3: Finale + PDF

const planOptions = ['🧉 Mates y charla', '🌅 Pasear por la ribera', '🍺 Birrita', '☕ Café'];

const floatCatSrcs = ['/memes/1.png', '/memes/2.png', '/memes/3.jpg', '/memes/4.png', '/memes/5.png'];

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [showPicker, setShowPicker] = useState<'date' | 'time' | null>(null);
  const [tempDate, setTempDate] = useState<Date>(new Date());
  const [tempHour, setTempHour] = useState(20);
  const [tempMinute, setTempMinute] = useState(0);
  const [dateError, setDateError] = useState(false);
  const [planError, setPlanError] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const floatCatsContainer = useRef<HTMLDivElement | null>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  // Formatear fecha
  const formattedDate = selectedDate
    ? `${selectedDate.getDate().toString().padStart(2, '0')}/${(selectedDate.getMonth() + 1).toString().padStart(2, '0')}/${selectedDate.getFullYear()}`
    : '';

  const fullDateTime = formattedDate && selectedTime ? `${formattedDate} a las ${selectedTime}` : '';

  useEffect(() => {
    if (showFinale) spawnCats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showFinale]);

  function spawnCats() {
    if (!floatCatsContainer.current) return;
    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        const img = document.createElement('img');
        img.className = 'float-cat';
        img.src = floatCatSrcs[Math.floor(Math.random() * floatCatSrcs.length)];
        img.style.left = `${Math.random() * 95}%`;
        img.style.animationDuration = `${3 + Math.random() * 4}s`;
        if (floatCatsContainer.current) {
          floatCatsContainer.current.appendChild(img);
          setTimeout(() => img.remove(), 8000);
        }
      }, i * 200);
    }
  }

  function confirmDate() {
    if (!selectedDate || !selectedTime) {
      setDateError(true);
      return;
    }
    setDateError(false);
    setCurrentStep(2);
  }

  function confirmPlan() {
    if (!selectedPlan) {
      setPlanError(true);
      return;
    }
    setPlanError(false);
    setCurrentStep(3);
  }

  async function downloadPDF() {
    await new Promise((resolve) => setTimeout(resolve, 150));
    const element = document.getElementById('pdf-confirmation');
    if (!element) return;
    try {
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5' });
      const imgWidth = 148;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('cita-confirmada.pdf');
    } catch (error) {
      console.error('Error generando PDF:', error);
    }
  }

  return (
    <main style={{ width: '100%', maxWidth: 560, margin: '0 auto', minHeight: '100vh', padding: '16px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <img src="/memes/gatito1.png" alt="gatito" style={{ width: 100, height: 'auto', borderRadius: 16, display: 'block', margin: '0 auto 12px', filter: 'drop-shadow(0 0 20px rgba(192,132,252,0.5))' }} />
          <h1 style={{ fontSize: 22, fontWeight: 900, background: 'linear-gradient(135deg, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1.2 }}>
            Rebe, tengo una propuesta para vos 🐱
          </h1>
          <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
            // ejecutando: invitacion_para_rebe_v1.0
          </p>
        </div>

        {/* PASO 0 — Inicio */}
        {currentStep === 0 && (
          <div style={{ animation: 'slideUp 0.4s cubic-bezier(.34,1.56,.64,1)' }}>
            <div style={{ background: 'var(--primary-light)', border: '2px solid rgba(124,58,237,0.2)', borderRadius: 'var(--radius)', padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
              <img src="/memes/gatito2.png" alt="gato" style={{ width: 56, height: 56, borderRadius: 12, flexShrink: 0 }} />
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary-dark)', lineHeight: 1.4 }}>
                Antes de responder... tengo algo para proponerte 🥺
                <small style={{ display: 'block', fontSize: 11, fontFamily: 'Fira Code, monospace', color: 'var(--primary)', opacity: 0.8, fontWeight: 400, marginTop: 4 }}>
                  /* se requiere una respuesta para continuar */
                </small>
              </div>
            </div>
            <button
              style={{ width: '100%', background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', padding: '14px 20px', fontFamily: 'Nunito, sans-serif', fontSize: 14, fontWeight: 800, cursor: 'pointer', letterSpacing: 0.5, boxShadow: '0 4px 12px rgba(124,58,237,0.3)' }}
              onClick={() => setCurrentStep(1)}
            >
              [ INICIAR PROTOCOLO → ]
            </button>
          </div>
        )}

        {/* PASO 1 — Fecha y hora */}
        {currentStep === 1 && (
          <div style={{ animation: 'slideUp 0.4s cubic-bezier(.34,1.56,.64,1)' }}>
            <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: 16, marginBottom: 16, border: '1px solid var(--border)', textAlign: 'center' }}>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 12 }}>
                <img src="/memes/3.jpg" alt="corgi" style={{ marginTop: 10, height: 80, width: 'auto', borderRadius: 12 }} />
                <img src="/memes/4.png" alt="gatito" style={{ marginTop: -10, height: 120, width: 90, borderRadius: 12 }} />
              </div>
              <span style={{ fontFamily: 'Fira Code, monospace', fontSize: 10, background: 'var(--primary-light)', color: 'var(--primary)', padding: '3px 8px', borderRadius: 100, display: 'inline-block', marginBottom: 10, fontWeight: 500 }}>
                // módulo: agenda.sync
              </span>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', lineHeight: 1.4, marginTop: 8, marginBottom: 16 }}>
                ¿Cuándo estás disponible? 📅
              </div>

              {/* Selector fecha */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                <label style={{ fontFamily: 'Fira Code, monospace', fontSize: 11, color: 'var(--text-muted)', textAlign: 'left' }}>Fecha:</label>
                <button
                  onClick={() => { setShowPicker('date'); setTempDate(selectedDate || new Date()); }}
                  style={{ width: '100%', padding: '14px 16px', background: selectedDate ? 'linear-gradient(135deg, var(--primary-light), #fff)' : 'var(--bg)', border: `2px solid ${selectedDate ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', fontSize: 15, fontWeight: 700, color: selectedDate ? 'var(--primary-dark)' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <span>{formattedDate || 'Selecciona una fecha'}</span>
                  <span>📅</span>
                </button>
              </div>

              {/* Selector hora */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                <label style={{ fontFamily: 'Fira Code, monospace', fontSize: 11, color: 'var(--text-muted)', textAlign: 'left' }}>Hora:</label>
                <button
                  onClick={() => setShowPicker('time')}
                  style={{ width: '100%', padding: '14px 16px', background: selectedTime ? 'linear-gradient(135deg, var(--primary-light), #fff)' : 'var(--bg)', border: `2px solid ${selectedTime ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', fontSize: 15, fontWeight: 700, color: selectedTime ? 'var(--primary-dark)' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <span>{selectedTime || 'Selecciona una hora'}</span>
                  <span>⏰</span>
                </button>
              </div>

              {/* Calendario */}
              {showPicker === 'date' && (
                <div style={{ marginTop: 8, background: 'var(--card)', border: '2px solid var(--primary)', borderRadius: 'var(--radius)', padding: 16, boxShadow: 'var(--shadow-lg)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <button onClick={() => { const d = new Date(tempDate); d.setMonth(d.getMonth() - 1); setTempDate(d); }} style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-light)', border: 'none', fontSize: 16, cursor: 'pointer' }}>←</button>
                    <span style={{ fontWeight: 800, fontSize: 14, color: 'var(--primary-dark)' }}>{tempDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</span>
                    <button onClick={() => { const d = new Date(tempDate); d.setMonth(d.getMonth() + 1); setTempDate(d); }} style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-light)', border: 'none', fontSize: 16, cursor: 'pointer' }}>→</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
                    {['D', 'L', 'M', 'X', 'J', 'V', 'S'].map((d) => (
                      <div key={d} style={{ textAlign: 'center', fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: '4px 0' }}>{d}</div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
                    {(() => {
                      const firstDay = new Date(tempDate.getFullYear(), tempDate.getMonth(), 1).getDay();
                      const daysInMonth = new Date(tempDate.getFullYear(), tempDate.getMonth() + 1, 0).getDate();
                      const cells = [];
                      for (let i = 0; i < firstDay; i++) cells.push(<div key={`e-${i}`} />);
                      for (let i = 1; i <= daysInMonth; i++) {
                        const date = new Date(tempDate.getFullYear(), tempDate.getMonth(), i);
                        const isSelected = selectedDate?.getDate() === i && selectedDate?.getMonth() === tempDate.getMonth() && selectedDate?.getFullYear() === tempDate.getFullYear();
                        const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
                        cells.push(
                          <button key={i} disabled={isPast} onClick={() => { if (!isPast) { setSelectedDate(date); setShowPicker(null); } }}
                            style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: isSelected ? 'var(--primary)' : 'transparent', color: isSelected ? 'white' : isPast ? 'var(--text-muted)' : 'var(--text)', fontSize: 12, fontWeight: isSelected ? 800 : 600, cursor: isPast ? 'not-allowed' : 'pointer', opacity: isPast ? 0.4 : 1 }}>
                            {i}
                          </button>
                        );
                      }
                      return cells;
                    })()}
                  </div>
                  <button onClick={() => setShowPicker(null)} style={{ marginTop: 12, width: '100%', padding: '10px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Listo ✓</button>
                </div>
              )}

              {/* Reloj */}
              {showPicker === 'time' && (
                <div style={{ marginTop: 8, background: 'var(--card)', border: '2px solid var(--accent)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow-lg)' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <button onClick={() => setTempHour((h) => (h - 1 + 24) % 24)} style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent-light)', border: 'none', fontSize: 18, cursor: 'pointer' }}>-</button>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                      <span style={{ fontSize: 36, fontWeight: 900, color: 'var(--primary-dark)' }}>{tempHour.toString().padStart(2, '0')}</span>
                      <span style={{ fontSize: 24, color: 'var(--accent)' }}>:</span>
                      <span style={{ fontSize: 36, fontWeight: 900, color: 'var(--primary-dark)' }}>{tempMinute.toString().padStart(2, '0')}</span>
                    </div>
                    <button onClick={() => setTempHour((h) => (h + 1) % 24)} style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent-light)', border: 'none', fontSize: 18, cursor: 'pointer' }}>+</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
                    {[0, 15, 30, 45].map((m) => (
                      <button key={m} onClick={() => setTempMinute(m)}
                        style={{ padding: '8px', borderRadius: 'var(--radius-sm)', border: `2px solid ${tempMinute === m ? 'var(--accent)' : 'var(--border)'}`, background: tempMinute === m ? 'var(--accent-light)' : 'transparent', color: tempMinute === m ? 'var(--accent)' : 'var(--text)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                        :{m.toString().padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                    <button onClick={() => { setTempHour(20); setTempMinute(0); }} style={{ flex: 1, padding: '10px', background: 'var(--primary-light)', color: 'var(--primary-dark)', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 700, cursor: 'pointer' }}>Tarde</button>
                    <button onClick={() => { setTempHour(21); setTempMinute(0); }} style={{ flex: 1, padding: '10px', background: 'var(--primary-light)', color: 'var(--primary-dark)', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 700, cursor: 'pointer' }}>Noche</button>
                  </div>
                  <button onClick={() => { setSelectedTime(`${tempHour.toString().padStart(2, '0')}:${tempMinute.toString().padStart(2, '0')}`); setShowPicker(null); }}
                    style={{ width: '100%', padding: '10px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Listo ✓</button>
                </div>
              )}

              {dateError && (
                <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 10, color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 6, padding: '6px 10px', marginTop: 8 }}>
                  // error: selecciona fecha y hora para continuar 🗓️
                </p>
              )}

              <button onClick={confirmDate}
                style={{ marginTop: 16, width: '100%', background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', padding: '12px 20px', fontFamily: 'Nunito, sans-serif', fontSize: 13, fontWeight: 800, cursor: 'pointer', letterSpacing: 0.5, boxShadow: '0 4px 12px rgba(124,58,237,0.3)' }}>
                [ CONFIRMAR FECHA → ]
              </button>
            </div>
          </div>
        )}

        {/* PASO 2 — Elegir plan */}
        {currentStep === 2 && (
          <div style={{ animation: 'slideUp 0.4s cubic-bezier(.34,1.56,.64,1)' }}>
            <div style={{ textAlign: 'center', margin: '8px 0 16px' }}>
              <img src="/memes/gatito3.png" alt="gato" style={{ display: 'block', margin: '0 auto', width: '100%', maxWidth: 200, height: 'auto' }} />
            </div>
            <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: 16, marginBottom: 12, border: '1px solid var(--border)' }}>
              <span style={{ fontFamily: 'Fira Code, monospace', fontSize: 10, background: 'var(--primary-light)', color: 'var(--primary)', padding: '3px 8px', borderRadius: 100, display: 'inline-block', marginBottom: 8, fontWeight: 500 }}>
                // módulo: plan.exe
              </span>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', lineHeight: 1.4 }}>
                🐱 Rebe, ¿qué plan te tienta más?
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {planOptions.map((option, i) => {
                const selected = selectedPlan === option;
                return (
                  <button key={i} onClick={() => { setSelectedPlan(option); setPlanError(false); }}
                    style={{ background: 'var(--bg)', border: `2px solid ${selected ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', padding: '10px 12px', cursor: 'pointer', textAlign: 'left', fontFamily: 'Nunito, sans-serif', fontSize: 12, fontWeight: 600, color: selected ? 'var(--primary-dark)' : 'var(--text)', display: 'flex', alignItems: 'center', gap: 8, boxShadow: selected ? '0 0 0 2px rgba(124,58,237,0.15)' : undefined }}>
                    <span style={{ width: 22, height: 22, background: selected ? 'var(--primary)' : 'var(--border)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fira Code, monospace', fontSize: 10, fontWeight: 600, color: selected ? 'white' : 'var(--text)', flexShrink: 0 }}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>
            {planError && (
              <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 10, color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 6, padding: '6px 10px', marginTop: 8 }}>
                ⚠ ¡Elige algo porfa! el algoritmo espera 🙏
              </p>
            )}
            <button onClick={confirmPlan}
              style={{ width: '100%', background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', padding: '12px 20px', fontFamily: 'Nunito, sans-serif', fontSize: 13, fontWeight: 800, cursor: 'pointer', letterSpacing: 0.5, boxShadow: '0 4px 12px rgba(124,58,237,0.3)', marginTop: 12 }}>
              [ CONFIRMAR PLAN → ]
            </button>
          </div>
        )}

        {/* PASO 3 — Finale + PDF */}
        {currentStep === 3 && (
          <div style={{ animation: 'slideUp 0.4s cubic-bezier(.34,1.56,.64,1)' }}>
            {/* Resumen */}
            <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 12, fontSize: 11 }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '10px 12px', gap: 8, borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 16, width: 24, textAlign: 'center' }}>📅</span>
                <span style={{ fontFamily: 'Fira Code, monospace', fontSize: 9, color: 'var(--text-muted)', flexShrink: 0 }}>cita://</span>
                <span style={{ fontWeight: 700, fontSize: 11, color: 'var(--text)', flex: 1 }}>{fullDateTime}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '10px 12px', gap: 8, background: 'var(--bg)' }}>
                <span style={{ fontSize: 16, width: 24, textAlign: 'center' }}>🧉</span>
                <span style={{ fontFamily: 'Fira Code, monospace', fontSize: 9, color: 'var(--text-muted)', flexShrink: 0 }}>plan://</span>
                <span style={{ fontWeight: 700, fontSize: 11, color: 'var(--text)', flex: 1 }}>{selectedPlan}</span>
              </div>
            </div>

            {/* Botón confirmar */}
            {!showFinale && (
              <button onClick={() => setShowFinale(true)}
                style={{ width: '100%', background: 'linear-gradient(135deg, var(--accent), #db2777)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', padding: '14px 20px', fontFamily: 'Nunito, sans-serif', fontSize: 13, fontWeight: 800, cursor: 'pointer', letterSpacing: 0.5, boxShadow: '0 4px 12px rgba(236,72,153,0.3)', marginTop: 12 }}>
                ✨ [ SÍ, ACEPTO LOS TÉRMINOS Y CONDICIONES ] ✨
              </button>
            )}

            {/* Finale */}
            {showFinale && (
              <>
                <div style={{ textAlign: 'center', padding: 16, background: 'var(--green-light)', border: '2px solid rgba(16,185,129,0.3)', borderRadius: 'var(--radius)', marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <img src="/memes/gatito0.png" alt="gatito0" style={{ width: 50, height: 50, objectFit: 'contain' }} />
                    <img src="/memes/gatito1.png" alt="gatito1" style={{ width: 80, height: 80, objectFit: 'contain' }} />
                    <img src="/memes/gatito0.png" alt="gatito0" style={{ width: 50, height: 50, objectFit: 'contain' }} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 900, color: 'var(--green)', marginBottom: 6 }}>¡Match confirmado!</h3>
                  <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 10, color: '#065f46', lineHeight: 1.5 }}>
                    // status: ÉXITO<br />
                    // romance.exe iniciado<br />
                    // nos vemos pronto 💜
                  </p>
                </div>
                <button onClick={downloadPDF}
                  style={{ marginTop: 12, width: '100%', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', padding: '12px 16px', fontWeight: 800, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '0 4px 12px rgba(124,58,237,0.3)' }}>
                  📄 Descargar PDF
                </button>
              </>
            )}

            <div ref={floatCatsContainer} />
          </div>
        )}

      </div>

      {/* PDF oculto — SIEMPRE en el DOM para que html2canvas pueda capturarlo */}
      <div id="pdf-confirmation" ref={pdfRef} style={{ position: 'fixed', left: '-9999px', top: 0, width: '148mm', background: 'white', fontFamily: 'Nunito, sans-serif', zIndex: -1 }}>
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <img src="/memes/gatito1.png" alt="gatito" style={{ width: 80, height: 'auto', margin: '0 auto 16px', display: 'block' }} />
          <h1 style={{ fontSize: 20, color: '#7c3aed', marginBottom: 4 }}>💜 ¡Cita Confirmada! 💜</h1>
          <p style={{ fontSize: 10, color: '#6b7280', marginBottom: 20 }}>// romance.exe iniciado correctamente</p>
        </div>
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{ border: '2px solid #ede9fe', borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
            <div style={{ background: '#f3e8ff', padding: '10px 14px', fontWeight: 800, fontSize: 11, color: '#7c3aed' }}>📋 Resumen de nuestra salida</div>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ fontSize: 9, color: '#6b7280' }}>📅 fecha:// </span>
              <span style={{ fontSize: 10, fontWeight: 700 }}>{fullDateTime || '—'}</span>
            </div>
            <div style={{ padding: '10px 14px', background: '#f9fafb' }}>
              <span style={{ fontSize: 9, color: '#6b7280' }}>🧉 plan:// </span>
              <span style={{ fontSize: 10, fontWeight: 700 }}>{selectedPlan || '—'}</span>
            </div>
          </div>
          <p style={{ fontSize: 9, color: '#6b7280', textAlign: 'center', lineHeight: 1.6 }}>
            Después de tantos mensajes,<br />
            creo que ya era hora de que nos viéramos en persona 💜<br />
            <span style={{ fontSize: 8 }}>// esperando_esos_mates.exe</span>
          </p>
        </div>
      </div>

    </main>
  );
}
