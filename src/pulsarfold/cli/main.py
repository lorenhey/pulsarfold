"""Interfaz de línea de comandos de PulsarFold / PulsarFold command-line interface."""

import argparse
import sys
import os
import yaml
from pulsarfold.core.observation import Observation
from pulsarfold.export.save import save_manifest, export_scientific_figures


def inspect(args):
    """Inspecciona metadatos de un archivo de observación / Inspect an observation file's metadata."""
    obs = Observation.load(args.file, args.format)
    print(f"Archivo / File: {obs.file_path}")
    print(f"Fuente / Source: {obs.source_name}")
    print(f"Formato / Format: {obs.file_format}")
    print(f"Duración / Duration: {obs.duration}")
    print(f"Ancho de banda / Bandwidth: {obs.bandwidth} @ {obs.center_frequency}")
    print(f"Muestras / Samples: {obs.n_samples}, Canales / Channels: {obs.n_channels}")


def process_batch(args):
    """Ejecuta un procesamiento por lotes desde un archivo YAML / Run a batch processing job from a YAML file."""
    with open(args.config, 'r') as f:
        config = yaml.safe_load(f)

    for job in config.get('jobs', []):
        obs = Observation.load(job['input'])

        if job.get('rfi_auto', False):
            obs = obs.auto_mask()

        dm = job.get('dm', 0.0)
        if dm > 0:
            obs = obs.dedisperse(dm=dm)

        period = job.get('period')
        if not period:
            print("Omitiendo trabajo sin período definido / Skipping job, no period defined.")
            continue

        n_bins = job.get('n_bins', 64)
        profile = obs.fold(period=period, dm=dm, n_bins=n_bins, n_subints=16, n_subbands=16)

        output_dir = job.get('output_dir', '.')
        prefix = job.get('prefix', 'output')

        export_scientific_figures(output_dir, prefix, profile, obs)
        save_manifest(os.path.join(output_dir, f"{prefix}_manifest.yaml"), obs, profile)
        print(f"Procesado / Processed {job['input']} -> {output_dir}/{prefix}")


def gui(args):
    """Inicia la interfaz gráfica de escritorio / Launch the desktop GUI."""
    try:
        from pulsarfold.gui.app import main as gui_main
        gui_main(args.file)
    except ImportError as e:
        print(f"No se pudo iniciar la GUI / Could not start GUI: {e}")
        print("Asegurate de tener instalados PySide6 y pyqtgraph / Ensure PySide6 and pyqtgraph are installed.")


def main():
    parser = argparse.ArgumentParser(
        description="PulsarFold: Banco compacto de análisis de púlsares / Compact Pulsar Workbench"
    )
    subparsers = parser.add_subparsers(
        dest="command",
        help="Comando a ejecutar / Command to run",
    )

    # inspect command
    p_inspect = subparsers.add_parser(
        "inspect",
        help="Inspeccionar un archivo de observación / Inspect an observation file",
    )
    p_inspect.add_parser_common = True
    p_inspect.add_argument(
        "file",
        help="Ruta al archivo de observación / Path to observation file",
    )
    p_inspect.add_argument(
        "--format",
        default="auto",
        help="Formato de archivo / File format",
    )

    # batch command
    p_batch = subparsers.add_parser(
        "batch",
        help="Ejecutar procesamiento por lotes desde YAML / Run batch processing from config",
    )
    p_batch.add_argument(
        "config",
        help="Ruta al archivo de configuración YAML / Path to YAML config file",
    )

    # gui command
    p_gui = subparsers.add_parser(
        "gui",
        help="Abrir la interfaz gráfica interactiva / Launch the interactive GUI",
    )
    p_gui.add_argument(
        "file",
        nargs="?",
        default=None,
        help="Archivo opcional para abrir al inicio / Optional file to open",
    )

    args = parser.parse_args()

    if args.command == "inspect":
        inspect(args)
    elif args.command == "batch":
        process_batch(args)
    elif args.command == "gui":
        gui(args)
    else:
        parser.print_help()
        sys.exit(1)


if __name__ == "__main__":
    main()
