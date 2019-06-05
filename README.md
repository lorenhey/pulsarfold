# PulsarFold (v0.9.1)

[Español](#español) · [English](#english)

[![Tests Passing](https://img.shields.io/badge/tests-6%2F6%20passed%20(100%25)-00e676.svg)](https://github.com/lorenhey/pulsarfold)
[![Python 3.12+](https://img.shields.io/badge/python-3.12+-blue.svg)](https://www.python.org/)
[![License: CC0-1.0](https://img.shields.io/badge/License-CC0%201.0-lightgrey.svg)](LICENSE)

---

## Español

**`pulsarfold` es un banco interactivo de astrofísica observacional y procesamiento de señales de radioastronomía:** permite realizar dedispersión incoherente en plasma frío, plegado por épocas (*epoch folding*), optimización metrológica de la Medida de Dispersión ($DM$), análisis de perfiles integrados de pulso y sonificación acústica de estrellas de neutrones en tiempo real.

### Filosofía y Alcance

`PulsarFold` está diseñado para el análisis riguroso de observaciones de púlsares (desde radiotelescopios pequeños o universitarios hasta datos de grandes observatorios):

- **Astrofísica transparente y rigurosa**: cada cálculo físico (retardo cromático, acumulación en bins de fase, estimación de ruido *off-pulse*) es explícito, reproducible e inspeccionable.
- **Visualización completa en falso color**: mapas 2D de sub-integraciones temporales vs. fase, espectrogramas dinámicos de frecuencia vs. fase y perfiles integrados unidimensionales $I(\phi)$.
- **Sonificación acústica interactiva**: escuchá el giro del púlsar en Web Audio (pulsos limpios o barridos dispersados *chirp* por el plasma interestelar).
- **Zero-Backend y Offline-First**: funciona tanto en cliente web (HTML5 / Canvas / SVG / Web Audio) como en suite de procesamiento por lotes en Python (CLI / GUI / API).

### Formulaciones Físicas y Matemáticas

#### 1. Retardo por Dispersión en Plasma Frío

Al propagarse por el medio interestelar ionizado (ISM), las frecuencias más bajas viajan a menor velocidad de grupo que las altas. El retardo relativo $\Delta t$ entre la frecuencia observada $
u$ y la frecuencia de referencia $
u_{	ext{ref}}$ (ambas en $	ext{MHz}$) viene dado por:

$$\Delta t = k_{	ext{DM}} 	imes 	ext{DM} 	imes \left( rac{1}{
u^2} - rac{1}{
u_{	ext{ref}}^2} 
ight)$$

donde la constante de dispersión astrofísica es:

$$k_{	ext{DM}} = rac{e^2}{2\pi m_e c} pprox 4.148808 	imes 10^3 \quad \left[ 	ext{MHz}^2 \, 	ext{pc}^{-1} \, 	ext{cm}^3 \, 	ext{s} 
ight]$$

y la **Medida de Dispersión** ($DM$) es la integral de columna de electrones libres:

$$	ext{DM} = \int_0^d n_e(l) \, dl \quad \left[ 	ext{pc cm}^{-3} 
ight]$$

#### 2. Algoritmo de Plegado por Épocas (Epoch Folding)

Para cada muestra en el tiempo $t$ respecto a la época $t_0$ y período $P$:

$$\phi(t) = \left( rac{t - t_0}{P} 
ight) \pmod 1$$

El pulso se discretiza en $N_{	ext{bins}}$ celdas de fase. La señal coherente se acumula constructivamente aumentando la relación señal-ruido en proporción a $\sqrt{N_{	ext{pulsos}}}$.

#### 3. Métricas de Detección (S/N y Chi-Cuadrado Reducido)

El piso de ruido térmico ($\mu_{	ext{off}}, \sigma_{	ext{off}}$) se determina sobre la región *off-pulse* (75% inferior de los bins ordenados):

$$	ext{SNR} = rac{I_{\max} - \mu_{	ext{off}}}{\sigma_{	ext{off}}}$$

$$\chi^2_{	ext{red}} = rac{1}{N_{	ext{bins}} - 1} \sum_{b=1}^{N_{	ext{bins}}} rac{(I_b - \mu_{	ext{off}})^2}{\sigma_{	ext{off}}^2}$$

### Catálogo de Púlsares de Referencia Incluidos

1. **PSR B0531+21 (Crab Pulsar)**:
   - $P = 33.39\ 	ext{ms}$ (~$30\ 	ext{Hz}$), $DM = 56.77\ 	ext{pc cm}^{-3}$.
   - Púlsar joven de la supernova SN 1054 con pulso principal e interpulso prominente.
2. **PSR B0833-45 (Vela Pulsar)**:
   - $P = 89.33\ 	ext{ms}$ (~$11.2\ 	ext{Hz}$), $DM = 67.97\ 	ext{pc cm}^{-3}$.
   - Uno de los púlsares más intensos del cielo austral, caracterizado por un pulso estrecho y gran emisión de alta energía.
3. **PSR J0437-4715 (Púlsar de Milisegundos)**:
   - $P = 5.757\ 	ext{ms}$ ($173.7\ 	ext{Hz}$, audible como tono musical en Fa), $DM = 2.64\ 	ext{pc cm}^{-3}$.
   - El MSP más brillante, reloj cósmico clave para la detección de ondas gravitacionales nanohertz (PTA).
4. **PSR B1919+21 (Jocelyn Bell "LGM-1")**:
   - $P = 1.3373\ 	ext{s}$, $DM = 12.44\ 	ext{pc cm}^{-3}$.
   - El primer púlsar descubierto en la historia (1967), célebre por su perfil apilado en la portada de *Unknown Pleasures*.
5. **Transitorio Rápido / FRB de Alto DM**:
   - $P = 250.0\ 	ext{ms}$, $DM = 180.0\ 	ext{pc cm}^{-3}$.
   - Curvatura cromática pronunciada para visualizar el alineamiento vertical al dedispersar.

### Inicio Rápido (Python Core y CLI)

#### Instalación
```bash
git clone https://github.com/lorenhey/pulsarfold.git
cd pulsarfold
uv sync
```

#### Ejecutar Tests Unitarios
```bash
uv run pytest
```
Salida esperada:
```text
tests\test_basic.py .
tests\test_core_e2e.py .
tests\test_gui.py .
tests\test_synth_pulsar_catalog.py ...
============================== 6 passed in 4.46s ==============================
```

#### Interfaz Gráfica de Escritorio (PySide6)
```bash
uv run pulsarfold gui
```

#### Procesamiento por Lotes
```bash
uv run pulsarfold batch config.yaml
```

### Licencia

Dedicado al dominio público bajo [CC0 1.0 Universal](LICENSE). Consultá `LICENSE` para más información.

---

## English

**`pulsarfold` is an interactive workbench for observational astrophysics and radio-astronomy signal processing:** it supports cold-plasma incoherent dedispersion, epoch folding, metrological Dispersion Measure ($DM$) optimization, integrated pulse profile analysis, and real-time acoustic sonification of neutron stars.

### Philosophy & Scope

`PulsarFold` is designed for rigorous analysis of pulsar observations, from small university radio telescopes to major observatory datasets:

- **Transparent, rigorous astrophysics**: every physical calculation (chromatic dispersion delay, phase-bin accumulation, off-pulse noise estimation) is explicit, reproducible, and inspectable.
- **Full false-color visualization**: 2D time sub-integration vs. phase maps, dynamic frequency vs. phase spectrograms, and 1D integrated pulse profiles $I(\phi)$.
- **Interactive acoustic sonification**: listen to neutron-star rotation via Web Audio (clean dedispersed pulses or interstellar plasma dispersion chirps).
- **Zero-Backend & Offline-First**: runs both as a client-side web application (HTML5 / Canvas / SVG / Web Audio) and as a Python batch/desktop processing suite (CLI / GUI / API).

### Physical & Mathematical Formulations

#### 1. Cold-Plasma Dispersion Delay

When propagating through the ionized interstellar medium (ISM), lower frequencies travel at a lower group velocity than higher frequencies. The relative arrival delay $\Delta t$ between an observed frequency $
u$ and a reference frequency $
u_{	ext{ref}}$ (both in $	ext{MHz}$) is:

$$\Delta t = k_{	ext{DM}} 	imes 	ext{DM} 	imes \left( rac{1}{
u^2} - rac{1}{
u_{	ext{ref}}^2} 
ight)$$

where the astrophysical dispersion constant is:

$$k_{	ext{DM}} = rac{e^2}{2\pi m_e c} pprox 4.148808 	imes 10^3 \quad \left[ 	ext{MHz}^2 \, 	ext{pc}^{-1} \, 	ext{cm}^3 \, 	ext{s} 
ight]$$

and the **Dispersion Measure** ($DM$) is the integrated free-electron column density along the line of sight:

$$	ext{DM} = \int_0^d n_e(l) \, dl \quad \left[ 	ext{pc cm}^{-3} 
ight]$$

#### 2. Epoch Folding Algorithm

For each sample at time $t$ relative to reference epoch $t_0$ and rotational period $P$:

$$\phi(t) = \left( rac{t - t_0}{P} 
ight) \pmod 1$$

The pulse phase is discretized into $N_{	ext{bins}}$ phase bins. Coherent signal adds constructively, increasing the signal-to-noise ratio proportionally to $\sqrt{N_{	ext{pulses}}}$.

#### 3. Detection Metrics (S/N and Reduced Chi-Squared)

The thermal noise floor ($\mu_{	ext{off}}, \sigma_{	ext{off}}$) is estimated over the off-pulse region (the lowest 75% of sorted phase bins):

$$	ext{SNR} = rac{I_{\max} - \mu_{	ext{off}}}{\sigma_{	ext{off}}}$$

$$\chi^2_{	ext{red}} = rac{1}{N_{	ext{bins}} - 1} \sum_{b=1}^{N_{	ext{bins}}} rac{(I_b - \mu_{	ext{off}})^2}{\sigma_{	ext{off}}^2}$$

### Included Reference Pulsar Catalog

1. **PSR B0531+21 (Crab Pulsar)**:
   - $P = 33.39\ 	ext{ms}$ (~$30\ 	ext{Hz}$), $DM = 56.77\ 	ext{pc cm}^{-3}$.
   - Young pulsar in the SN 1054 supernova remnant with a prominent main pulse and interpulse.
2. **PSR B0833-45 (Vela Pulsar)**:
   - $P = 89.33\ 	ext{ms}$ (~$11.2\ 	ext{Hz}$), $DM = 67.97\ 	ext{pc cm}^{-3}$.
   - One of the brightest pulsars in the southern sky, characterized by a narrow pulse and strong high-energy emission.
3. **PSR J0437-4715 (Millisecond Pulsar)**:
   - $P = 5.757\ 	ext{ms}$ ($173.7\ 	ext{Hz}$, audible as an F3 pitch), $DM = 2.64\ 	ext{pc cm}^{-3}$.
   - Brightest millisecond pulsar, a key cosmic clock for Pulsar Timing Arrays (PTAs) targeting nanohertz gravitational waves.
4. **PSR B1919+21 (Jocelyn Bell "LGM-1")**:
   - $P = 1.3373\ 	ext{s}$, $DM = 12.44\ 	ext{pc cm}^{-3}$.
   - The first pulsar ever discovered (1967), renowned for its stacked pulse plot on the cover of *Unknown Pleasures*.
5. **Fast Transient / High-DM FRB**:
   - $P = 250.0\ 	ext{ms}$, $DM = 180.0\ 	ext{pc cm}^{-3}$.
   - Strong chromatic sweep curvature demonstrating vertical phase alignment under exact dedispersion.

### Quick Start (Python Core & CLI)

#### Installation
```bash
git clone https://github.com/lorenhey/pulsarfold.git
cd pulsarfold
uv sync
```

#### Run Unit Tests
```bash
uv run pytest
```
Expected output:
```text
tests\test_basic.py .
tests\test_core_e2e.py .
tests\test_gui.py .
tests\test_synth_pulsar_catalog.py ...
============================== 6 passed in 4.46s ==============================
```

#### Desktop GUI (PySide6)
```bash
uv run pulsarfold gui
```

#### Batch Processing
```bash
uv run pulsarfold batch config.yaml
```

### License

Dedicated to the public domain under [CC0 1.0 Universal](LICENSE). See `LICENSE` for details.
