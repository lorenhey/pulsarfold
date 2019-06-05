/**
 * pulsar-catalog.js - Catálogo de referencia de púlsares astrofísicos / Benchmark catalog of astrophysical pulsars,
 * observation parameters, and realistic synthetic emission profiles.
 * 
 * Part of pulsarfold v0.9.1
 */

(function (window) {
  'use strict';

  const PulsarCatalog = [
    {
      id: 'crab-b0531',
      name: 'PSR B0531+21 (Crab Pulsar)',
      nameEn: 'PSR B0531+21 (Crab Pulsar)',
      designation: 'J0534+2200 / Nebulosa del Cangrejo (SN 1054)',
      designationEn: 'J0534+2200 / Crab Nebula (SN 1054)',
      periodSec: 0.033392, // 33.39 ms (~29.95 Hz)
      periodMs: 33.392,
      dmTrue: 56.77,
      fCenterMhz: 1400.0,
      fBandwidthMhz: 128.0,
      nChans: 32,
      nSamples: 2048,
      sampleTimeUs: 128.0, // microseconds
      pulseProfile: {
        components: [
          { phase: 0.22, width: 0.045, amplitude: 1.0 }, // Main Pulse
          { phase: 0.62, width: 0.055, amplitude: 0.55 }  // Interpulse
        ]
      },
      description: 'Púlsar joven en el centro de la Nebulosa del Cangrejo. Presenta morfología de doble pico (pulso principal e interpulso separados por ~0.4 de fase), emitiendo en radio, óptico, rayos X y gamma.',
      descriptionEn: 'Young pulsar at the center of the Crab Nebula. Features a double-peaked morphology (main pulse and interpulse separated by ~0.4 in phase), emitting across radio, optical, X-ray, and gamma-ray bands.'
    },
    {
      id: 'vela-b0833',
      name: 'PSR B0833-45 (Vela Pulsar)',
      nameEn: 'PSR B0833-45 (Vela Pulsar)',
      designation: 'J0835-4510 / Remanente de Supernova Vela',
      designationEn: 'J0835-4510 / Vela Supernova Remnant',
      periodSec: 0.089328, // 89.33 ms (~11.19 Hz)
      periodMs: 89.328,
      dmTrue: 67.97,
      fCenterMhz: 1415.0,
      fBandwidthMhz: 64.0,
      nChans: 32,
      nSamples: 2048,
      sampleTimeUs: 180.0,
      pulseProfile: {
        components: [
          { phase: 0.42, width: 0.038, amplitude: 1.0 }
        ]
      },
      description: 'Uno de los púlsares más brillantes del hemisferio sur. Posee un pulso único y estrecho con elevada emisión de alta energía y frecuentes glitches observacionales en su rotación.',
      descriptionEn: 'One of the brightest pulsars in the southern sky. Features a narrow single pulse, strong high-energy emission, and frequent rotational glitches.'
    },
    {
      id: 'j0437-4715',
      name: 'PSR J0437-4715 (Púlsar de Milisegundo)',
      nameEn: 'PSR J0437-4715 (Millisecond Pulsar)',
      designation: 'Púlsar de Milisegundos de Referencia (Reloj Cósmico PTA)',
      designationEn: 'Flagship Millisecond Pulsar (PTA Cosmic Clock)',
      periodSec: 0.005757, // 5.757 ms (~173.7 Hz)
      periodMs: 5.757,
      dmTrue: 2.64,
      fCenterMhz: 1400.0,
      fBandwidthMhz: 128.0,
      nChans: 32,
      nSamples: 2048,
      sampleTimeUs: 25.0,
      pulseProfile: {
        components: [
          { phase: 0.50, width: 0.06, amplitude: 1.0 },
          { phase: 0.65, width: 0.08, amplitude: 0.25 }
        ]
      },
      description: 'El púlsar de milisegundos más cercano y brillante. Rota 173.7 veces por segundo (audible como tono musical) y es un pilar fundamental en arreglos de temporización (PTA) para la detección de ondas gravitacionales nanohertz.',
      descriptionEn: 'The closest and brightest millisecond pulsar. Rotates 173.7 times per second (audible as a musical pitch) and serves as a cornerstone in Pulsar Timing Arrays (PTAs) for nanohertz gravitational-wave detection.'
    },
    {
      id: 'b1919-21',
      name: 'PSR B1919+21 (Jocelyn Bell "LGM-1")',
      nameEn: 'PSR B1919+21 (Jocelyn Bell "LGM-1")',
      designation: 'Primer Púlsar Descubierto (1967, Cambridge)',
      designationEn: 'First Pulsar Discovered (1967, Cambridge)',
      periodSec: 1.3373, // 1.337 s
      periodMs: 1337.3,
      dmTrue: 12.44,
      fCenterMhz: 408.0,
      fBandwidthMhz: 16.0,
      nChans: 32,
      nSamples: 2048,
      sampleTimeUs: 2500.0,
      pulseProfile: {
        components: [
          { phase: 0.35, width: 0.04, amplitude: 1.0 }
        ]
      },
      description: 'El histórico púlsar que inauguró la radioastronomía de púlsares en 1967. Famoso por su gráfico de pulsos sucesivos apilados que ilustró el disco "Unknown Pleasures" de Joy Division.',
      descriptionEn: 'The historic pulsar that inaugurated pulsar radio astronomy in 1967. Famous for its stacked successive-pulse plot featured on the cover of Joy Division\'s "Unknown Pleasures".'
    },
    {
      id: 'frb-high-dm',
      name: 'Transitorio Rápido / Púlsar de Alto DM',
      nameEn: 'Fast Transient / High-DM Pulsar',
      designation: 'Barrido Rápido Sintético (ISM Profundo)',
      designationEn: 'Synthetic Fast Sweep Candidate (Deep ISM)',
      periodSec: 0.250, // 250 ms
      periodMs: 250.0,
      dmTrue: 180.0,
      fCenterMhz: 1400.0,
      fBandwidthMhz: 256.0,
      nChans: 32,
      nSamples: 2048,
      sampleTimeUs: 400.0,
      pulseProfile: {
        components: [
          { phase: 0.50, width: 0.035, amplitude: 1.0 }
        ]
      },
      description: 'Simulación didáctica de un transitorio de alta dispersión interestelar (DM = 180.0 pc cm^-3). Evidencia la curvatura hiperbólica en el espectro dinámico que se rectifica verticalmente al aplicar dedispersión exacta.',
      descriptionEn: 'Didactic simulation of a high-dispersion transient (DM = 180.0 pc cm^-3). Highlights the hyperbolic sweep in the dynamic spectrum that straightens vertically under exact dedispersion.'
    }
  ];

  window.PulsarCatalog = PulsarCatalog;
})(typeof window !== 'undefined' ? window : this);
