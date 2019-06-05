/**
 * pulsar-app.js - Controlador principal de la aplicación / Main Application Controller for pulsarfold workbench.
 * Controls data synthesis, real-time folding sliders, Web Audio sonification,
 * offline ES/EN i18n switching, and astrophysical reporting.
 * 
 * Part of pulsarfold v0.9.1
 */

(function (window) {
  'use strict';

  const I18N = {
    es: {
      pageTitle: 'PulsarFold v0.9.1 | Banco Astrofísico de Dedispersión Incoherente y Plegado por Épocas',
      brandTagline: 'Banco Astrofísico de Dedispersión Incoherente, Plegado por Épocas y Sonificación',
      exportJson: 'Exportar JSON',
      exportJsonTitle: 'Exportar reporte astrofísico en JSON',
      exportCsv: 'Exportar CSV',
      exportCsvTitle: 'Descargar perfil integrado en CSV',
      tabFolding: 'Espectro de Fase y Plegado',
      tabFreqPhase: 'Mapa Fase-Frecuencia (Dedispersión)',
      tabDmOpt: 'Optimización DM y Curva S/N',
      tabSonification: 'Sonificación Astrofísica',
      tabTheory: 'Terminal CLI y Tratado Teórico',
      kpiSnrTitle: 'Relación Señal-Ruido (S/N)',
      kpiSnrSub: 'Significancia estadística (σ)',
      kpiDmTitle: 'Medida de Dispersión (DM)',
      kpiDmSub: 'Densidad columna (pc cm⁻³)',
      kpiPeriodTitle: 'Período de Rotación P',
      kpiPeriodSub: 'Tiempo entre pulsos (ms)',
      kpiChi2Title: 'Chi-Cuadrado Reducido (χ²_red)',
      kpiChi2Sub: 'Hipótesis nula plana',
      kpiWidthTitle: 'Ancho de Pulso (W50 / FWHM)',
      kpiWidthSub: 'Fracción del ciclo de fase',
      kpiFreqTitle: 'Frecuencia de Giro',
      kpiFreqSub: 'Rotaciones por segundo (Hz)',
      panelPulsar: 'Púlsar de Observación',
      labelColormap: 'Paleta Falso Color (Heatmap):',
      panelFoldingParams: 'Ajuste de Parámetros de Plegado',
      labelTrialDm: 'Medida Dispersión Ensayo (DM):',
      labelFoldPeriod: 'Período de Plegado P:',
      labelPhaseBins: 'Resolución de Fase (Bins):',
      btnOptimizeDm: 'Optimizar DM (Pico S/N)',
      btnReset: 'Restablecer',
      panelSonification: 'Sonificación Astrofísica',
      btnDedisp: 'Dedispersado',
      playDedispTitle: 'Escuchar pulsos limpios alineados',
      btnDisp: 'Barrido ISM',
      playDispTitle: 'Escuchar barrido de frecuencia por plasma',
      btnStop: 'Silenciar',
      titleTimePhase: 'Sub-integraciones Temporales vs. Fase del Pulso (Tiempo vs. φ)',
      labelRotPhase: 'Fase Rotacional: 0.0 → 1.0',
      titleProf1d: 'Perfil Integrado Colapsado I(φ) y Región Off-Pulse',
      titleFreqPhase: 'Sub-bandas de Frecuencia vs. Fase del Pulso (Espectro Dinámico Dedispersado)',
      titleDmOpt: 'Curva de Detección: Relación Señal-Ruido (S/N) en función de la Medida de Dispersión',
      titleSonificationLab: 'Laboratorio de Sonificación Acústica de Púlsares (Web Audio API)',
      sonificationIntro: 'La frecuencia de rotación de las estrellas de neutrones abarca desde pulsos lentos (B1919+21 a ~0.75 Hz) hasta tonos audibles musicales en púlsares de milisegundos (PSR J0437-4715 a 173.7 Hz, tono Fa/F3).',
      modeATitle: 'Modo A: Pulso Dedispersado (Rotación Limpia)',
      modeBTitle: 'Modo B: Barrido Dispersado (Retardo de Plasma ISM)',
      cliTitle: 'pulsarfold - consola astrofísica de plegado (v0.9.1)',
      cliPlaceholder: 'Escribí un comando (help, catalog, load, dm, period, optimize, play, stop, snr, summary, report, lang)...',
      footerDomain: 'Procesamiento Astrofísico de Señales y Radioastronomía',
      footerLicense: 'Licencia MIT | Motor 100% en Cliente (Sin Backend y Web Audio)',
      pulsarOptions: {
        'vela-b0833': 'PSR B0833-45 (Vela Pulsar - P: 89.33 ms, DM: 67.97)',
        'crab-b0531': 'PSR B0531+21 (Crab Pulsar - P: 33.39 ms, DM: 56.77)',
        'j0437-4715': 'PSR J0437-4715 (Milisegundo - P: 5.76 ms, DM: 2.64)',
        'b1919-21': 'PSR B1919+21 (Jocelyn Bell LGM-1 - P: 1.34 s, DM: 12.44)',
        'frb-high-dm': 'Transitorio de Alto DM (FRB Simulado - DM: 180.0)'
      },
      colormapOptions: {
        turbo: 'Google Turbo (Espectro Completo)',
        magma: 'Magma (Percepción Lineal)',
        matrixCyan: 'Matrix Cyan (Astrofísica)'
      }
    },
    en: {
      pageTitle: 'PulsarFold v0.9.1 | Astrophysical Workbench for Incoherent Dedispersion & Epoch Folding',
      brandTagline: 'Astrophysical Workbench for Incoherent Dedispersion, Epoch Folding & Sonification',
      exportJson: 'Export JSON',
      exportJsonTitle: 'Export astrophysical report as JSON',
      exportCsv: 'Export CSV',
      exportCsvTitle: 'Download integrated profile as CSV',
      tabFolding: 'Phase Spectrum & Folding',
      tabFreqPhase: 'Phase-Frequency Map (Dedispersion)',
      tabDmOpt: 'DM Optimization & S/N Curve',
      tabSonification: 'Astrophysical Sonification',
      tabTheory: 'CLI Terminal & Theory Treatise',
      kpiSnrTitle: 'Signal-to-Noise Ratio (S/N)',
      kpiSnrSub: 'Statistical significance (σ)',
      kpiDmTitle: 'Dispersion Measure (DM)',
      kpiDmSub: 'Electron column density (pc cm⁻³)',
      kpiPeriodTitle: 'Rotation Period P',
      kpiPeriodSub: 'Pulse interval (ms)',
      kpiChi2Title: 'Reduced Chi-Squared (χ²_red)',
      kpiChi2Sub: 'Flat null hypothesis',
      kpiWidthTitle: 'Pulse Width (W50 / FWHM)',
      kpiWidthSub: 'Fraction of phase cycle',
      kpiFreqTitle: 'Spin Frequency',
      kpiFreqSub: 'Rotations per second (Hz)',
      panelPulsar: 'Target Pulsar',
      labelColormap: 'False-Color Palette (Heatmap):',
      panelFoldingParams: 'Folding Parameters',
      labelTrialDm: 'Trial Dispersion Measure (DM):',
      labelFoldPeriod: 'Folding Period P:',
      labelPhaseBins: 'Phase Resolution (Bins):',
      btnOptimizeDm: 'Optimize DM (Peak S/N)',
      btnReset: 'Reset',
      panelSonification: 'Astrophysical Sonification',
      btnDedisp: 'Dedispersed',
      playDedispTitle: 'Listen to clean aligned pulses',
      btnDisp: 'ISM Sweep',
      playDispTitle: 'Listen to plasma dispersion chirp sweep',
      btnStop: 'Mute',
      titleTimePhase: 'Time Sub-integrations vs. Pulse Phase (Time vs. φ)',
      labelRotPhase: 'Rotational Phase: 0.0 → 1.0',
      titleProf1d: 'Collapsed Integrated Profile I(φ) & Off-Pulse Region',
      titleFreqPhase: 'Frequency Sub-bands vs. Pulse Phase (Dedispersed Dynamic Spectrum)',
      titleDmOpt: 'Detection Curve: Signal-to-Noise Ratio (S/N) vs. Dispersion Measure',
      titleSonificationLab: 'Acoustic Pulsar Sonification Lab (Web Audio API)',
      sonificationIntro: 'Neutron-star spin frequencies span from slow beats (B1919+21 at ~0.75 Hz) to audible musical tones in millisecond pulsars (PSR J0437-4715 at 173.7 Hz, F3 pitch).',
      modeATitle: 'Mode A: Dedispersed Pulse (Clean Rotation)',
      modeBTitle: 'Mode B: Dispersed Sweep (ISM Plasma Delay)',
      cliTitle: 'pulsarfold - astrophysical folding console (v0.9.1)',
      cliPlaceholder: 'Enter a command (help, catalog, load, dm, period, optimize, play, stop, snr, summary, report, lang)...',
      footerDomain: 'Astrophysical Signal Processing & Radio Astronomy',
      footerLicense: 'MIT License | 100% Client-Side Engine (Zero Backend & Web Audio)',
      pulsarOptions: {
        'vela-b0833': 'PSR B0833-45 (Vela Pulsar - P: 89.33 ms, DM: 67.97)',
        'crab-b0531': 'PSR B0531+21 (Crab Pulsar - P: 33.39 ms, DM: 56.77)',
        'j0437-4715': 'PSR J0437-4715 (Millisecond - P: 5.76 ms, DM: 2.64)',
        'b1919-21': 'PSR B1919+21 (Jocelyn Bell LGM-1 - P: 1.34 s, DM: 12.44)',
        'frb-high-dm': 'High-DM Transient (Simulated FRB - DM: 180.0)'
      },
      colormapOptions: {
        turbo: 'Google Turbo (Full Spectrum)',
        magma: 'Magma (Perceptually Uniform)',
        matrixCyan: 'Matrix Cyan (Astrophysics)'
      }
    }
  };

  class PulsarApp {
    constructor() {
      this.lang = 'es';
      this.currentPulsarId = 'vela-b0833';
      this.currentPulsar = null;

      // Astrophysical parameters
      this.trialDm = 67.97;
      this.trialPeriodSec = 0.089328;
      this.nBins = 128;
      this.nSubints = 16;
      this.nSubbands = 16;
      this.colormap = 'turbo';

      // Synthetic raw observation buffer
      this.rawObservation = null;
      this.freqsMhz = null;
      this.sampleTimeSec = 0.000180;
      this.nSamples = 2048;
      this.nChans = 32;

      // Folded state & metrics
      this.foldedObj = null;
      this.prof1D = null;
      this.timePhaseMap = null;
      this.freqPhaseMap = null;
      this.currentMetrics = { snr: 0, reducedChi2: 0, fwhmPhase: 0, offStd: 0 };
      this.optResult = null;

      this.audioEngine = new window.PulsarEngine.PulsarAudioEngine();
    }

    init() {
      this.bindDOMElements();
      this.bindEvents();
      this.setLanguage('es');
      this.loadPulsar(this.currentPulsarId);
      this.initCli();
    }

    bindDOMElements() {
      this.dom = {
        // Language switch
        btnLangEs: document.getElementById('btn-lang-es'),
        btnLangEn: document.getElementById('btn-lang-en'),

        // Visualizers
        canvasTimePhase: document.getElementById('canvas-time-phase'),
        canvasFreqPhase: document.getElementById('canvas-freq-phase'),
        containerProf1D: document.getElementById('container-prof-1d'),
        containerDmOpt: document.getElementById('container-dm-opt'),
        cliTerminal: document.getElementById('cli-terminal'),
        cliInput: document.getElementById('cli-input'),

        // Selectors & Sliders
        pulsarSelect: document.getElementById('pulsar-select'),
        colormapSelect: document.getElementById('colormap-select'),
        sliderDm: document.getElementById('slider-dm'),
        valDm: document.getElementById('val-dm'),
        sliderPeriod: document.getElementById('slider-period'),
        valPeriod: document.getElementById('val-period'),
        sliderBins: document.getElementById('slider-bins'),
        valBins: document.getElementById('val-bins'),

        // Playback Buttons
        btnPlayDedisp: document.getElementById('btn-play-dedisp'),
        btnPlayDisp: document.getElementById('btn-play-disp'),
        btnStopAudio: document.getElementById('btn-stop-audio'),
        btnOptimizeDm: document.getElementById('btn-optimize-dm'),
        btnResetParams: document.getElementById('btn-reset-params'),

        // KPI Cards
        kpiSnr: document.getElementById('kpi-snr'),
        kpiDm: document.getElementById('kpi-dm'),
        kpiPeriod: document.getElementById('kpi-period'),
        kpiChi2: document.getElementById('kpi-chi2'),
        kpiPulseWidth: document.getElementById('kpi-pulse-width'),
        kpiRotFreq: document.getElementById('kpi-rot-freq'),

        // Export
        btnExportJson: document.getElementById('btn-export-json'),
        btnExportCsv: document.getElementById('btn-export-csv')
      };
    }

    setLanguage(lang) {
      this.lang = lang === 'en' ? 'en' : 'es';
      const dict = I18N[this.lang];

      document.documentElement.lang = this.lang;
      document.title = dict.pageTitle;

      if (this.dom.btnLangEs && this.dom.btnLangEn) {
        this.dom.btnLangEs.classList.toggle('active', this.lang === 'es');
        this.dom.btnLangEs.setAttribute('aria-pressed', this.lang === 'es' ? 'true' : 'false');
        this.dom.btnLangEn.classList.toggle('active', this.lang === 'en');
        this.dom.btnLangEn.setAttribute('aria-pressed', this.lang === 'en' ? 'true' : 'false');
      }

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });

      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) {
          el.setAttribute('title', dict[key]);
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
          el.setAttribute('placeholder', dict[key]);
        }
      });

      document.querySelectorAll('[data-lang-block]').forEach(el => {
        const blockLang = el.getAttribute('data-lang-block');
        el.style.display = blockLang === this.lang ? '' : 'none';
      });

      if (this.dom.pulsarSelect && dict.pulsarOptions) {
        Array.from(this.dom.pulsarSelect.options).forEach(opt => {
          if (dict.pulsarOptions[opt.value]) {
            opt.textContent = dict.pulsarOptions[opt.value];
          }
        });
      }

      if (this.dom.colormapSelect && dict.colormapOptions) {
        Array.from(this.dom.colormapSelect.options).forEach(opt => {
          if (dict.colormapOptions[opt.value]) {
            opt.textContent = dict.colormapOptions[opt.value];
          }
        });
      }

      this.render();
    }

    bindEvents() {
      // Language switch
      if (this.dom.btnLangEs) {
        this.dom.btnLangEs.addEventListener('click', () => this.setLanguage('es'));
      }
      if (this.dom.btnLangEn) {
        this.dom.btnLangEn.addEventListener('click', () => this.setLanguage('en'));
      }

      // Tab switching
      document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
          document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
          tab.classList.add('active');
          const targetId = tab.getAttribute('data-target');
          const targetContent = document.getElementById(targetId);
          if (targetContent) targetContent.classList.add('active');
          this.render();
        });
      });

      // Pulsar selector
      if (this.dom.pulsarSelect) {
        this.dom.pulsarSelect.addEventListener('change', (e) => {
          this.loadPulsar(e.target.value);
        });
      }

      // Colormap selector
      if (this.dom.colormapSelect) {
        this.dom.colormapSelect.addEventListener('change', (e) => {
          this.colormap = e.target.value;
          this.render();
        });
      }

      // DM Slider
      if (this.dom.sliderDm) {
        this.dom.sliderDm.addEventListener('input', (e) => {
          const val = parseFloat(e.target.value);
          this.setDm(val);
        });
      }

      // Period Slider
      if (this.dom.sliderPeriod) {
        this.dom.sliderPeriod.addEventListener('input', (e) => {
          const valMs = parseFloat(e.target.value);
          this.setPeriodMs(valMs);
        });
      }

      // Bins Slider
      if (this.dom.sliderBins) {
        this.dom.sliderBins.addEventListener('input', (e) => {
          const bins = parseInt(e.target.value, 10);
          this.nBins = bins;
          if (this.dom.valBins) this.dom.valBins.textContent = bins.toString();
          this.computeFold();
          this.render();
        });
      }

      // Action Buttons
      if (this.dom.btnPlayDedisp) {
        this.dom.btnPlayDedisp.addEventListener('click', () => this.playAudio('dedispersed'));
      }
      if (this.dom.btnPlayDisp) {
        this.dom.btnPlayDisp.addEventListener('click', () => this.playAudio('dispersed'));
      }
      if (this.dom.btnStopAudio) {
        this.dom.btnStopAudio.addEventListener('click', () => this.stopAudio());
      }
      if (this.dom.btnOptimizeDm) {
        this.dom.btnOptimizeDm.addEventListener('click', () => {
          this.runDmOptimization();
          this.render();
        });
      }
      if (this.dom.btnResetParams) {
        this.dom.btnResetParams.addEventListener('click', () => this.loadPulsar(this.currentPulsarId));
      }

      // Export Buttons
      if (this.dom.btnExportJson) {
        this.dom.btnExportJson.addEventListener('click', () => this.exportJsonReport());
      }
      if (this.dom.btnExportCsv) {
        this.dom.btnExportCsv.addEventListener('click', () => this.exportProfileCsv());
      }

      window.addEventListener('resize', () => this.render());
    }

    loadPulsar(pulsarId) {
      const p = window.PulsarCatalog.find(item => item.id === pulsarId) || window.PulsarCatalog[0];
      this.currentPulsarId = p.id;
      this.currentPulsar = p;

      this.trialDm = p.dmTrue;
      this.trialPeriodSec = p.periodSec;
      this.sampleTimeSec = p.sampleTimeUs / 1e6;
      this.nSamples = p.nSamples;
      this.nChans = p.nChans;

      // Setup frequencies array (high to low)
      const fCenter = p.fCenterMhz;
      const fHalfBw = p.fBandwidthMhz / 2.0;
      const fStart = fCenter + fHalfBw;
      const fStep = p.fBandwidthMhz / p.nChans;
      this.freqsMhz = new Float64Array(p.nChans);
      for (let c = 0; c < p.nChans; c++) {
        this.freqsMhz[c] = fStart - c * fStep;
      }

      // Update slider bounds & values
      if (this.dom.sliderDm) {
        const dmMax = Math.max(10.0, p.dmTrue * 2.0);
        this.dom.sliderDm.min = 0;
        this.dom.sliderDm.max = dmMax.toFixed(1);
        this.dom.sliderDm.step = (dmMax / 200).toFixed(2);
        this.dom.sliderDm.value = this.trialDm;
        if (this.dom.valDm) this.dom.valDm.textContent = `${this.trialDm.toFixed(2)} pc/cm³`;
      }

      if (this.dom.sliderPeriod) {
        const pMs = p.periodMs;
        this.dom.sliderPeriod.min = (pMs * 0.95).toFixed(3);
        this.dom.sliderPeriod.max = (pMs * 1.05).toFixed(3);
        this.dom.sliderPeriod.step = (pMs * 0.0002).toFixed(4);
        this.dom.sliderPeriod.value = pMs;
        if (this.dom.valPeriod) this.dom.valPeriod.textContent = `${pMs.toFixed(3)} ms`;
      }

      // Generate synthetic observation
      this.generateObservationData();

      // Fold & compute
      this.computeFold();
      this.runDmOptimization();
      this.render();
    }

    generateObservationData() {
      const p = this.currentPulsar;
      const totalCells = this.nSamples * this.nChans;
      this.rawObservation = new Float32Array(totalCells);

      // 1. Gaussian background noise
      for (let i = 0; i < totalCells; i++) {
        const u1 = Math.max(1e-12, Math.random());
        const u2 = Math.random();
        const randNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
        this.rawObservation[i] = 10.0 + randNormal * 1.5;
      }

      // 2. Inject pulses with true cold plasma dispersion delays
      const delays = window.PulsarEngine.calculateDelays(this.freqsMhz, p.dmTrue);
      const totalTimeSec = this.nSamples * this.sampleTimeSec;
      const nPulses = Math.floor(totalTimeSec / p.periodSec);

      for (let pulseIdx = 0; pulseIdx < nPulses; pulseIdx++) {
        const pulseCenterT = pulseIdx * p.periodSec;

        p.pulseProfile.components.forEach(comp => {
          const compCenterT = pulseCenterT + comp.phase * p.periodSec;
          const compWidthSec = comp.width * p.periodSec;

          for (let c = 0; c < this.nChans; c++) {
            // Pulse arrives delayed at channel c
            const arrivalT = compCenterT + delays[c];
            const peakSamp = Math.round(arrivalT / this.sampleTimeSec);

            // Spread energy across samples according to Gaussian envelope
            const halfWinSamps = Math.max(2, Math.round((compWidthSec * 2.5) / this.sampleTimeSec));
            for (let s = -halfWinSamps; s <= halfWinSamps; s++) {
              const curSamp = peakSamp + s;
              if (curSamp >= 0 && curSamp < this.nSamples) {
                const dt = (curSamp * this.sampleTimeSec) - arrivalT;
                const env = Math.exp(-0.5 * Math.pow(dt / (compWidthSec * 0.45), 2));
                const signalAmp = comp.amplitude * 8.5 * env;
                this.rawObservation[curSamp * this.nChans + c] += signalAmp;
              }
            }
          }
        });
      }
    }

    computeFold() {
      if (!this.rawObservation) return;

      // 1. Incoherent Dedispersion
      const dedisp = window.PulsarEngine.dedisperse(
        this.rawObservation,
        this.nSamples,
        this.nChans,
        this.freqsMhz,
        this.sampleTimeSec,
        this.trialDm
      );

      // 2. Epoch Folding
      this.foldedObj = window.PulsarEngine.fold(
        dedisp,
        this.nSamples,
        this.nChans,
        this.sampleTimeSec,
        this.trialPeriodSec,
        this.nBins,
        this.nSubints,
        this.nSubbands
      );

      // 3. Collapsed 1D Profile & Maps
      this.prof1D = window.PulsarEngine.get1DProfile(this.foldedObj);
      this.timePhaseMap = window.PulsarEngine.getTimePhaseMap(this.foldedObj);
      this.freqPhaseMap = window.PulsarEngine.getFreqPhaseMap(this.foldedObj);

      // 4. Metrics
      this.currentMetrics = window.PulsarEngine.calculateSnr(this.prof1D);

      // 5. Update KPI Cards
      this.updateKpis();
    }

    runDmOptimization() {
      if (!this.rawObservation) return;
      const p = this.currentPulsar;
      const minDm = Math.max(0, p.dmTrue - 15.0);
      const maxDm = p.dmTrue + 15.0;

      this.optResult = window.PulsarEngine.optimizeDm(
        this.rawObservation,
        this.nSamples,
        this.nChans,
        this.freqsMhz,
        this.sampleTimeSec,
        this.trialPeriodSec,
        minDm,
        maxDm,
        25,
        64
      );
    }

    setDm(dmVal) {
      this.trialDm = Math.max(0, dmVal);
      if (this.dom.valDm) this.dom.valDm.textContent = `${this.trialDm.toFixed(2)} pc/cm³`;
      this.computeFold();
      this.render();
    }

    setPeriodMs(pMs) {
      this.trialPeriodSec = pMs / 1000.0;
      if (this.dom.valPeriod) this.dom.valPeriod.textContent = `${pMs.toFixed(3)} ms`;
      this.computeFold();
      this.render();
    }

    updateKpis() {
      const m = this.currentMetrics;

      if (this.dom.kpiSnr) {
        this.dom.kpiSnr.textContent = `${m.snr.toFixed(1)} σ`;
      }
      if (this.dom.kpiDm) {
        this.dom.kpiDm.textContent = `${this.trialDm.toFixed(2)}`;
      }
      if (this.dom.kpiPeriod) {
        this.dom.kpiPeriod.textContent = `${(this.trialPeriodSec * 1000).toFixed(3)} ms`;
      }
      if (this.dom.kpiChi2) {
        this.dom.kpiChi2.textContent = m.reducedChi2.toFixed(1);
      }
      if (this.dom.kpiPulseWidth) {
        this.dom.kpiPulseWidth.textContent = `${(m.fwhmPhase * 100).toFixed(1)}%`;
      }
      if (this.dom.kpiRotFreq) {
        const freqHz = 1.0 / this.trialPeriodSec;
        this.dom.kpiRotFreq.textContent = `${freqHz.toFixed(1)} Hz`;
      }
    }

    render() {
      // 1. Time vs Phase Heatmap
      if (this.dom.canvasTimePhase && this.timePhaseMap) {
        window.PulsarPlotter.renderHeatmap(this.dom.canvasTimePhase, this.timePhaseMap, { colormap: this.colormap });
      }

      // 2. Freq vs Phase Heatmap
      if (this.dom.canvasFreqPhase && this.freqPhaseMap) {
        window.PulsarPlotter.renderHeatmap(this.dom.canvasFreqPhase, this.freqPhaseMap, { colormap: this.colormap });
      }

      // 3. 1D Integrated Profile
      if (this.dom.containerProf1D && this.prof1D) {
        window.PulsarPlotter.renderIntegratedProfile(this.dom.containerProf1D, this.prof1D, this.currentMetrics, { lang: this.lang });
      }

      // 4. DM Optimization Curve
      if (this.dom.containerDmOpt && this.optResult) {
        window.PulsarPlotter.renderDmOptimizationCurve(this.dom.containerDmOpt, this.optResult, { lang: this.lang });
      }
    }

    playAudio(mode = 'dedispersed') {
      this.audioEngine.start(this.trialPeriodSec, this.trialDm, mode);
      if (mode === 'dedispersed' && this.dom.btnPlayDedisp) {
        this.dom.btnPlayDedisp.style.borderColor = '#00e676';
      } else if (mode === 'dispersed' && this.dom.btnPlayDisp) {
        this.dom.btnPlayDisp.style.borderColor = '#00e5ff';
      }
    }

    stopAudio() {
      this.audioEngine.stop();
      if (this.dom.btnPlayDedisp) this.dom.btnPlayDedisp.style.borderColor = '';
      if (this.dom.btnPlayDisp) this.dom.btnPlayDisp.style.borderColor = '';
    }

    getSummary() {
      const p = this.currentPulsar;
      const m = this.currentMetrics;
      const isEn = this.lang === 'en';
      return {
        name: isEn && p.nameEn ? p.nameEn : p.name,
        designation: isEn && p.designationEn ? p.designationEn : p.designation,
        periodMs: this.trialPeriodSec * 1000.0,
        freqHz: 1.0 / this.trialPeriodSec,
        trialDm: this.trialDm,
        dmTrue: p.dmTrue,
        snr: m.snr,
        reducedChi2: m.reducedChi2,
        fwhmPhase: m.fwhmPhase,
        nBins: this.nBins,
        nSamples: this.nSamples,
        nChans: this.nChans
      };
    }

    generateMarkdownReport() {
      const s = this.getSummary();
      if (this.lang === 'en') {
        return `
# Astrophysical Pulsar Folding & Dedispersion Report
**Source:** ${s.name} (${s.designation})
**Analysis Timestamp:** ${new Date().toISOString()}

## 1. Synchronization & Folding Parameters
- **Folding Period P:** ${s.periodMs.toFixed(4)} ms
- **Spin Frequency:** ${s.freqHz.toFixed(3)} Hz
- **Trial Dispersion Measure (DM):** ${s.trialDm.toFixed(2)} pc cm⁻³ (Catalog: ${s.dmTrue.toFixed(2)} pc cm⁻³)

## 2. Detection & Quality Metrics
- **Signal-to-Noise Ratio (S/N):** ${s.snr.toFixed(2)} σ
- **Reduced Chi-Squared (χ²_red):** ${s.reducedChi2.toFixed(2)}
- **Pulse Width (W50 / FWHM):** ${(s.fwhmPhase * 100).toFixed(1)}% of phase cycle

## 3. Ingestion & Grid Configuration
- **Radio Frequency Channels:** ${s.nChans} sub-bands
- **Integrated Time Samples:** ${s.nSamples}
- **Phase Resolution:** ${s.nBins} bins
        `.trim();
      }
      return `
# Reporte Astrofísico de Plegado y Dedispersión de Púlsar
**Fuente:** ${s.name} (${s.designation})
**Fecha de Análisis:** ${new Date().toISOString()}

## 1. Parámetros de Sincronización y Plegado
- **Período de Plegado P:** ${s.periodMs.toFixed(4)} ms
- **Frecuencia de Rotación:** ${s.freqHz.toFixed(3)} Hz
- **Medida de Dispersión Ensayo (DM):** ${s.trialDm.toFixed(2)} pc cm⁻³ (Catálogo: ${s.dmTrue.toFixed(2)} pc cm⁻³)

## 2. Métricas de Detección y Calidad
- **Relación Señal-Ruido (S/N):** ${s.snr.toFixed(2)} σ
- **Chi-Cuadrado Reducido (χ²_red):** ${s.reducedChi2.toFixed(2)}
- **Ancho a Media Altura (W50 / FWHM):** ${(s.fwhmPhase * 100).toFixed(1)}% del ciclo de fase

## 3. Configuración de Ingesta y Cuadrícula
- **Canales de Radiofrecuencia:** ${s.nChans} sub-bandas
- **Muestras Temporales Integradas:** ${s.nSamples}
- **Resolución de Fase:** ${s.nBins} bins
      `.trim();
    }

    exportJsonReport() {
      const s = this.getSummary();
      const data = {
        pulsar_summary: s,
        metrics: this.currentMetrics,
        dm_optimization: this.optResult ? {
          best_dm: this.optResult.bestDm,
          best_snr: this.optResult.bestSnr,
          dms: Array.from(this.optResult.dms),
          snrs: Array.from(this.optResult.snrs)
        } : null,
        metadata: {
          software: 'PulsarFold',
          version: '2.0.0',
          engine: 'pulsar-engine.js'
        }
      };
      const str = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
      const a = document.createElement('a');
      a.href = str;
      a.download = `pulsarfold_${this.currentPulsarId}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    exportProfileCsv() {
      if (!this.prof1D) return;
      let csv = 'phase_bin,phase_fraction,intensity\n';
      const n = this.prof1D.length;
      for (let i = 0; i < n; i++) {
        csv += `${i},${(i / n).toFixed(4)},${this.prof1D[i].toFixed(4)}\n`;
      }
      const str = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
      const a = document.createElement('a');
      a.href = str;
      a.download = `pulsar_profile_${this.currentPulsarId}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    initCli() {
      if (window.PulsarCli && this.dom.cliTerminal && this.dom.cliInput) {
        window.PulsarCli.init(this.dom.cliTerminal, this.dom.cliInput, this);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const app = new PulsarApp();
    app.init();
    window.pulsarApp = app;
  });

})(typeof window !== 'undefined' ? window : this);
