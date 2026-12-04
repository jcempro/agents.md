"""Verifica reexecução, ausência e normalização física em uma raiz descartável."""

import importlib.util
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory


def main() -> None:
    """Executa o gerador real e observa efeitos exclusivamente na fixture."""
    source = Path(__file__).resolve().parents[1]
    rules = Path("src/.ia.rules")
    index = rules / "normative-index.json"
    view = rules / "generated/discovery.json"
    chart = rules / "generated/normative-map.md"
    outputs = [index, view, chart, Path("README.md")]
    script = source / rules / "scenarios/governance/scripts/normative-graph.py"
    spec = importlib.util.spec_from_file_location("normative_graph", script)
    graph = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(graph)
    nodes = json.loads((source / index).read_bytes())["nodes"]
    with TemporaryDirectory() as directory:
        root = Path(directory)
        for name in outputs + [Path("src") / node["path"] for node in nodes]:
            target = root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text((source / name).read_text(encoding="utf-8"), encoding="utf-8", newline="\n")
        for name in outputs:
            os.utime(root / name, (1000000000, 1000000000))
        initial = {name: (root / name).stat().st_mtime_ns for name in outputs}
        graph.materialize(root, write=True, check=True)
        assert all((root / name).stat().st_mtime_ns == initial[name] for name in outputs)

        content = (root / chart).read_bytes()
        (root / chart).write_bytes(content.replace(b"\n", b"\r\n"))
        graph.materialize(root, write=False, check=True)
        (root / view).unlink()
        try:
            graph.materialize(root, write=False, check=True)
        except RuntimeError as error:
            assert str(error) == f"GRAFO_DERIVADO_OBSOLETO:{view.as_posix()}"
        else:
            raise AssertionError("visão ausente aceita")
        graph.materialize(root, write=True, check=True)
        assert (root / chart).read_bytes() == content
        assert (root / view).read_bytes() == (source / view).read_text(encoding="utf-8").encode()
        assert all((root / name).stat().st_mtime_ns == initial[name] for name in [index, Path("README.md")])


if __name__ == "__main__":
    main()
