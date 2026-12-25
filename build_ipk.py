"""Pure-Python packager that builds a webOS .ipk archive for Clock5LGTV."""

import io
import os
import tarfile
import time


def make_ar_header(filename: str, size: int, mtime: int | None = None) -> bytes:
    if mtime is None:
        mtime = int(time.time())
    fn = (filename + "/").ljust(16)
    mt = str(mtime).ljust(12)
    uid = "0".ljust(6)
    gid = "0".ljust(6)
    mode = "100644".ljust(8)
    sz = str(size).ljust(10)
    magic = "`\n"
    return (fn + mt + uid + gid + mode + sz + magic).encode("ascii")


def create_ipk(
    src_dir: str,
    output_ipk: str,
    app_id: str = "com.antigravity.clock5lgtv",
    version: str = "1.0.0",
) -> None:
    # 1. debian-binary
    debian_binary = b"2.0\n"

    # 2. control.tar.gz
    control_text = f"""Package: {app_id}
Version: {version}
Section: misc
Priority: optional
Architecture: all
Maintainer: ostrowto
Description: Clock5LGTV OLED Clock for LG webOS
"""
    control_tar_io = io.BytesIO()
    with tarfile.open(fileobj=control_tar_io, mode="w:gz") as tar:
        control_bytes = control_text.encode("utf-8")
        ti = tarfile.TarInfo(name="./control")
        ti.size = len(control_bytes)
        ti.mtime = int(time.time())
        ti.mode = 0o644
        tar.addfile(ti, io.BytesIO(control_bytes))
    control_tar_gz = control_tar_io.getvalue()

    # 3. data.tar.gz
    data_tar_io = io.BytesIO()
    with tarfile.open(fileobj=data_tar_io, mode="w:gz") as tar:
        base_dir = f"./usr/palm/applications/{app_id}"

        for d in ["./usr", "./usr/palm", "./usr/palm/applications", base_dir]:
            d_info = tarfile.TarInfo(name=d)
            d_info.type = tarfile.DIRTYPE
            d_info.mode = 0o755
            d_info.mtime = int(time.time())
            tar.addfile(d_info)

        for root, _, files in os.walk(src_dir):
            for f in sorted(files):
                full_p = os.path.join(root, f)
                rel_p = os.path.relpath(full_p, src_dir).replace("\\", "/")
                target_p = f"{base_dir}/{rel_p}"

                with open(full_p, "rb") as fp:
                    content = fp.read()

                fi = tarfile.TarInfo(name=target_p)
                fi.size = len(content)
                fi.mode = 0o644
                fi.mtime = int(os.path.getmtime(full_p))
                tar.addfile(fi, io.BytesIO(content))
    data_tar_gz = data_tar_io.getvalue()

    # 4. Combine into AR archive (.ipk)
    ar_magic = b"!<arch>\n"
    with open(output_ipk, "wb") as out:
        out.write(ar_magic)
        for name, payload in (
            ("debian-binary", debian_binary),
            ("control.tar.gz", control_tar_gz),
            ("data.tar.gz", data_tar_gz),
        ):
            out.write(make_ar_header(name, len(payload)))
            out.write(payload)
            if len(payload) % 2 == 1:
                out.write(b"\n")

    print(f"SUCCESS: Package created: {output_ipk} ({os.path.getsize(output_ipk)} bytes)")


if __name__ == "__main__":
    import json

    base = os.path.dirname(os.path.abspath(__file__))
    src = os.path.join(base, "Clock5LGTV")
    with open(os.path.join(src, "appinfo.json"), "r", encoding="utf-8") as fp:
        meta = json.load(fp)
    app_id = meta.get("id", "com.antigravity.clock5lgtv")
    version = meta.get("version", "1.1.0")
    out = os.path.join(base, f"{app_id}_{version}_all.ipk")
    create_ipk(src, out, app_id=app_id, version=version)
