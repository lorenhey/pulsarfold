"""Ejemplo de generación, dedispersión y plegado sintético / Synthetic pulsar generation, dedispersion, and folding example."""

import os
from pulsarfold.io.synthetic import generate_synthetic_pulsar
from pulsarfold.export.save import export_scientific_figures, save_manifest


def main():
    print("Generando observación sintética... / Generating synthetic observation...")
    obs = generate_synthetic_pulsar(
        duration=10.0,
        period=0.1,
        dm=50.0,
        snr_per_pulse=3.0,
        fch1=1500.0,
        n_channels=64
    )

    print("Aplicando enmascarado automático de RFI... / Applying auto mask...")
    obs = obs.auto_mask()

    print("Dedispersando... / Dedispersing...")
    obs = obs.dedisperse(dm=50.0)

    print("Plegando... / Folding...")
    profile = obs.fold(period=0.1, n_bins=128, n_subints=16, n_subbands=16)

    output_dir = "example_output"
    print(f"Exportando resultados en / Exporting results to {output_dir}/...")
    export_scientific_figures(output_dir, "synth", profile, obs)
    save_manifest(os.path.join(output_dir, "manifest.yaml"), obs, profile)
    print("Listo / Done!")


if __name__ == "__main__":
    main()
