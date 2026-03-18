# 安全执行用户代码：子进程、超时、限制导入（阶段五使用）
import sys
import subprocess
import tempfile
import os
from config import RUN_TIMEOUT_SECONDS, ALLOWED_IMPORTS


def run_user_code(code):
    """在子进程中执行用户代码，返回 (stdout, stderr, ok)。"""
    allowed = set(ALLOWED_IMPORTS)
    head = []
    for line in code.splitlines():
        s = line.strip()
        if s.startswith('import ') or s.startswith('from '):
            parts = s.replace('import ', ' ').replace('from ', ' ').split()
            for p in parts:
                if p == 'import' or p == 'as':
                    continue
                mod = p.split('.')[0].split(',')[0]
                if mod and mod not in allowed:
                    return '', '不允许的模块: ' + mod, False
        head.append(line)
    full = '\n'.join(head)
    with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False, encoding='utf-8') as f:
        f.write(full)
        path = f.name
    env = {**os.environ, 'PYTHONIOENCODING': 'utf-8'}
    try:
        r = subprocess.run(
            [sys.executable, path],
            capture_output=True,
            timeout=RUN_TIMEOUT_SECONDS,
            cwd=tempfile.gettempdir(),
            env=env
        )
        out = (r.stdout or b'').decode('utf-8', errors='replace')
        err = (r.stderr or b'').decode('utf-8', errors='replace')
        return out, err, r.returncode == 0
    except subprocess.TimeoutExpired:
        return '', '运行超时（' + str(RUN_TIMEOUT_SECONDS) + ' 秒）', False
    except Exception as e:
        return '', str(e), False
    finally:
        try:
            os.unlink(path)
        except Exception:
            pass
