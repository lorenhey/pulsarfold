/**
 * pulsar-cli.js - Emulador CLI en navegador / In-browser CLI emulator for pulsarfold commands.
 * 
 * Part of pulsarfold v0.9.1
 */

(function (window) {
  'use strict';

  function initCli(terminalElement, inputElement, appInstance) {
    if (!terminalElement || !inputElement) return;

    const history = [];
    let historyIdx = -1;

    function isEn() {
      return appInstance && appInstance.lang === 'en';
    }

    function println(text, cssClass = '') {
      const line = document.createElement('div');
      line.className = 'cli-line ' + cssClass;
      line.textContent = text;
      terminalElement.appendChild(line);
      terminalElement.scrollTop = terminalElement.scrollHeight;
    }

    // Welcome banner (Spanish default)
    println('====================================================================', 'cli-accent');
    println('  PulsarFold v0.9.1 - Banco Astrofísico de Plegado y Dedispersión   ', 'cli-accent');
    println('  Escribí "help" para ver los comandos disponibles o "catalog".     ', 'cli-dim');
    println('====================================================================', 'cli-accent');

    function executeCommand(cmdStr) {
      const raw = cmdStr.trim();
      if (!raw) return;

      history.push(raw);
      historyIdx = history.length;

      println('pulsarfold:~$ ' + raw, 'cli-prompt');

      const parts = raw.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);
      const en = isEn();

      switch (cmd) {
        case 'help':
          if (en) {
            println('Available commands:');
            println('  catalog                      List pulsars and candidates in the catalog.');
            println('  load <id>                    Load a pulsar into the workbench.');
            println('  dm <val>                     Set trial DM (pc cm^-3) and re-fold.');
            println('  period <ms>                  Set folding period in milliseconds.');
            println('  optimize                     Scan trial DMs to maximize S/N.');
            println('  play [dedispersed|dispersed] Play pulsar sonification via Web Audio.');
            println('  stop                         Stop audio sonification.');
            println('  snr                          Display S/N and reduced chi-squared metrics.');
            println('  summary                      Astrophysical summary of the integrated profile.');
            println('  report                       Generate Markdown audit report.');
            println('  lang <es|en>                 Switch UI language (es / en).');
            println('  clear                        Clear terminal output.');
          } else {
            println('Comandos disponibles:');
            println('  catalog                      Lista los púlsares y candidatos del catálogo.');
            println('  load <id>                    Carga un púlsar en el banco de trabajo.');
            println('  dm <val>                     Ajusta el DM de ensayo (pc cm^-3) y repliega.');
            println('  period <ms>                  Ajusta el período de plegado en milisegundos.');
            println('  optimize                     Escanea DMs de ensayo para maximizar la S/N.');
            println('  play [dedispersed|dispersed] Sonificación del púlsar en Web Audio.');
            println('  stop                         Detiene la sonificación.');
            println('  snr                          Muestra la relación señal-ruido y chi-cuadrado.');
            println('  summary                      Resumen astrofísico del perfil integrado.');
            println('  report                       Genera reporte de auditoría en Markdown.');
            println('  lang <es|en>                 Cambia el idioma de la interfaz (es / en).');
            println('  clear                        Limpia la terminal.');
          }
          break;

        case 'clear':
          terminalElement.innerHTML = '';
          break;

        case 'lang':
          if (args.length > 0 && (args[0].toLowerCase() === 'es' || args[0].toLowerCase() === 'en')) {
            const target = args[0].toLowerCase();
            if (appInstance && typeof appInstance.setLanguage === 'function') {
              appInstance.setLanguage(target);
            }
            println(target === 'en' ? '✓ Language set to English (EN).' : '✓ Idioma establecido en Español (ES).', 'cli-success');
          } else {
            println(en ? 'Usage: lang <es|en>' : 'Uso: lang <es|en>', 'cli-warn');
          }
          break;

        case 'catalog':
          println(en ? 'Reference Pulsar Catalog:' : 'Catálogo de Púlsares de Referencia:');
          window.PulsarCatalog.forEach(p => {
            const name = en && p.nameEn ? p.nameEn : p.name;
            println(`  • ${p.id.padEnd(16)} ${name.padEnd(32)} P: ${p.periodMs.toFixed(3)} ms | DM: ${p.dmTrue} pc/cm³`);
          });
          break;

        case 'load':
          if (args.length === 0) {
            println(en ? 'Usage: load <pulsar-id>. Type "catalog" to list IDs.' : 'Uso: load <pulsar-id>. Escribí "catalog" para ver los IDs.', 'cli-warn');
          } else {
            const id = args[0].toLowerCase();
            const found = window.PulsarCatalog.find(p => p.id.toLowerCase() === id);
            if (found) {
              appInstance.loadPulsar(found.id);
              const name = en && found.nameEn ? found.nameEn : found.name;
              println(
                en
                  ? `✓ Loaded pulsar: ${name} (P = ${found.periodMs.toFixed(3)} ms, DM = ${found.dmTrue} pc/cm³)`
                  : `✓ Púlsar cargado: ${name} (P = ${found.periodMs.toFixed(3)} ms, DM = ${found.dmTrue} pc/cm³)`,
                'cli-success'
              );
            } else {
              println(en ? `Pulsar not found: "${id}".` : `Púlsar no encontrado: "${id}".`, 'cli-error');
            }
          }
          break;

        case 'dm':
          if (args.length === 0) {
            println(
              en
                ? `Current DM: ${appInstance.trialDm.toFixed(2)} pc/cm³ (True DM: ${appInstance.currentPulsar.dmTrue} pc/cm³)`
                : `DM actual: ${appInstance.trialDm.toFixed(2)} pc/cm³ (DM real: ${appInstance.currentPulsar.dmTrue} pc/cm³)`
            );
          } else {
            const val = parseFloat(args[0]);
            if (!isNaN(val) && val >= 0) {
              appInstance.setDm(val);
              println(
                en
                  ? `✓ Trial DM set to ${val.toFixed(2)} pc/cm³ (S/N: ${appInstance.currentMetrics.snr.toFixed(1)})`
                  : `✓ DM ajustado a ${val.toFixed(2)} pc/cm³ (S/N: ${appInstance.currentMetrics.snr.toFixed(1)})`,
                'cli-success'
              );
            } else {
              println(en ? 'DM value must be a non-negative number.' : 'El valor de DM debe ser un número positivo.', 'cli-error');
            }
          }
          break;

        case 'period':
          if (args.length === 0) {
            println(
              en
                ? `Current period: ${(appInstance.trialPeriodSec * 1000).toFixed(3)} ms`
                : `Período actual: ${(appInstance.trialPeriodSec * 1000).toFixed(3)} ms`
            );
          } else {
            const valMs = parseFloat(args[0]);
            if (!isNaN(valMs) && valMs > 0) {
              appInstance.setPeriodMs(valMs);
              println(
                en ? `✓ Folding period set to ${valMs.toFixed(3)} ms` : `✓ Período ajustado a ${valMs.toFixed(3)} ms`,
                'cli-success'
              );
            } else {
              println(en ? 'Period must be greater than 0 ms.' : 'El período debe ser mayor a 0 ms.', 'cli-error');
            }
          }
          break;

        case 'optimize':
          println(en ? 'Scanning DM parameter space...' : 'Escaneando espacio de parámetros DM...');
          appInstance.runDmOptimization();
          println(
            en
              ? `✓ Optimal DM found: ${appInstance.optResult.bestDm.toFixed(2)} pc/cm³ (Max S/N: ${appInstance.optResult.bestSnr.toFixed(1)})`
              : `✓ DM óptimo hallado: ${appInstance.optResult.bestDm.toFixed(2)} pc/cm³ (S/N máx: ${appInstance.optResult.bestSnr.toFixed(1)})`,
            'cli-success'
          );
          break;

        case 'play':
          {
            const mode = args[0] && args[0].toLowerCase() === 'dispersed' ? 'dispersed' : 'dedispersed';
            appInstance.playAudio(mode);
            println(
              en
                ? `▶ Playing acoustic sonification [Mode: ${mode}]`
                : `▶ Reproduciendo sonificación acústica [Modo: ${mode}]`,
              'cli-success'
            );
          }
          break;

        case 'stop':
          appInstance.stopAudio();
          println(en ? '■ Sonification stopped.' : '■ Sonificación detenida.', 'cli-dim');
          break;

        case 'snr':
          {
            const m = appInstance.currentMetrics;
            if (en) {
              println('--- Detection Metrics ---', 'cli-accent');
              println(`  Signal-to-Noise Ratio (S/N): ${m.snr.toFixed(2)} σ`);
              println(`  Reduced Chi-Squared:         ${m.reducedChi2.toFixed(2)}`);
              println(`  Pulse Width (W50 / FWHM):    ${(m.fwhmPhase * 100).toFixed(1)}% of phase`);
              println(`  Noise Floor (Off-pulse σ):   ${m.offStd.toFixed(4)}`);
            } else {
              println('--- Métricas de Detección ---', 'cli-accent');
              println(`  Relación Señal-Ruido (S/N):  ${m.snr.toFixed(2)} σ`);
              println(`  Chi-Cuadrado Reducido:       ${m.reducedChi2.toFixed(2)}`);
              println(`  Ancho de Pulso (W50 / FWHM): ${(m.fwhmPhase * 100).toFixed(1)}% de fase`);
              println(`  Piso de Ruido (Off-pulse σ): ${m.offStd.toFixed(4)}`);
            }
          }
          break;

        case 'summary':
          {
            const s = appInstance.getSummary();
            if (en) {
              println('--- Astrophysical Summary ---', 'cli-accent');
              println(`  Pulsar:             ${s.name}`);
              println(`  Designation:        ${s.designation}`);
              println(`  Period P:           ${s.periodMs.toFixed(3)} ms (Frequency: ${s.freqHz.toFixed(2)} Hz)`);
              println(`  Dispersion Measure: ${s.trialDm.toFixed(2)} pc/cm³ (True: ${s.dmTrue.toFixed(2)})`);
              println(`  Detection S/N:      ${s.snr.toFixed(1)} σ (χ²_red: ${s.reducedChi2.toFixed(1)})`);
              println(`  Pulse Width W50:    ${(s.fwhmPhase * 100).toFixed(1)}% of phase`);
            } else {
              println('--- Resumen Astrofísico ---', 'cli-accent');
              println(`  Púlsar:            ${s.name}`);
              println(`  Designación:       ${s.designation}`);
              println(`  Período P:         ${s.periodMs.toFixed(3)} ms (Frecuencia: ${s.freqHz.toFixed(2)} Hz)`);
              println(`  Medida Dispersión: ${s.trialDm.toFixed(2)} pc/cm³ (Real: ${s.dmTrue.toFixed(2)})`);
              println(`  Detección S/N:     ${s.snr.toFixed(1)} σ (χ²_red: ${s.reducedChi2.toFixed(1)})`);
              println(`  Ancho W50:         ${(s.fwhmPhase * 100).toFixed(1)}% de fase`);
            }
          }
          break;

        case 'report':
          println(appInstance.generateMarkdownReport());
          break;

        default:
          println(
            en
              ? `Unrecognized command: "${cmd}". Type "help" for available commands.`
              : `Comando no reconocido: "${cmd}". Escribí "help" para ver los comandos.`,
            'cli-error'
          );
          break;
      }
    }

    inputElement.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = inputElement.value;
        inputElement.value = '';
        executeCommand(val);
      } else if (e.key === 'ArrowUp') {
        if (history.length > 0 && historyIdx > 0) {
          historyIdx--;
          inputElement.value = history[historyIdx];
        }
      } else if (e.key === 'ArrowDown') {
        if (historyIdx < history.length - 1) {
          historyIdx++;
          inputElement.value = history[historyIdx];
        } else {
          historyIdx = history.length;
          inputElement.value = '';
        }
      }
    });
  }

  window.PulsarCli = { init: initCli };
})(typeof window !== 'undefined' ? window : this);
