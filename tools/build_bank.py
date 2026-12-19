#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
题库构建脚本：从 bank-data.js 生成「分章节」题库文件，同时压缩题目图片、清理冗余图片。

输入：bank-data.js（老师从 App 内「导出题库文件」得到的完整题库，含 base64 图片）
输出：
  - bank-index.js        —— 极小的章节索引（版本号 + 各章题目数）
  - bank-ch4.js ...      —— 每章一个文件，仅含该章题目（图片已压缩）

用法：python3 tools/build_bank.py
之后把 index.html 里 quiz.js?v= 版本号 +1（或由提交脚本处理），再推送部署。
"""
import re
import io
import os
import json
import base64

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'bank-data.js')

try:
    from PIL import Image
    HAS_PIL = True
except Exception:
    HAS_PIL = False

MAX_WIDTH = 900
WEBP_QUALITY = 85


def decode_data_url(url):
    m = re.match(r'data:(image/[a-zA-Z0-9.+-]+);base64,(.+)', url, re.S)
    if not m:
        return None, None
    return m.group(1), m.group(2)


def compress_image(url):
    """把 base64 图片重采样到 MAX_WIDTH、转 WebP；若结果更大则保留原图。"""
    mime, b64 = decode_data_url(url)
    if not b64 or not HAS_PIL:
        return url
    try:
        raw = base64.b64decode(b64)
        img = Image.open(io.BytesIO(raw))
        img.load()
        if img.mode in ('RGBA', 'P', 'LA'):
            # 白底铺平，避免透明谱例在深色背景看不清
            if img.mode in ('RGBA', 'LA') or 'transparency' in (img.info or {}):
                bg = Image.new('RGB', img.size, (255, 255, 255))
                if img.mode == 'P':
                    img = img.convert('RGBA')
                bg.paste(img, mask=img.split()[-1] if img.mode in ('RGBA', 'LA') else None)
                img = bg
            else:
                img = img.convert('RGB')
        else:
            img = img.convert('RGB')
        w, h = img.size
        if w > MAX_WIDTH:
            nh = max(1, round(h * MAX_WIDTH / w))
            img = img.resize((MAX_WIDTH, nh), Image.LANCZOS)
        buf = io.BytesIO()
        img.save(buf, 'WEBP', quality=WEBP_QUALITY, method=4)
        new_b64 = base64.b64encode(buf.getvalue()).decode('ascii')
        if len(new_b64) >= len(b64):
            return url  # 没变小就保留原图
        return 'data:image/webp;base64,' + new_b64
    except Exception:
        return url


def main():
    s = io.open(SRC, encoding='utf-8', errors='replace').read()
    ver = re.search(r'window\.__BANK_DATA_VERSION__\s*=\s*"([^"]+)"', s)
    version = ver.group(1) if ver else 'unknown'
    m = re.search(r'window\.__BANK_DATA__\s*=\s*(\[.*\]);', s, re.S)
    if not m:
        raise SystemExit('无法解析 bank-data.js')
    data = json.loads(m.group(1))
    print('题目总数:', len(data), '版本:', version)

    cleaned = 0
    compressed = 0
    chapters = {}
    for q in data:
        # 清理：连接题/配和声题已绑定 MusicXML 后，题干图学生端不再显示，可删除
        if q.get('type') in ('link', 'harmonize') and q.get('musicxml'):
            if (q.get('image') or '').startswith('data:image'):
                q['image'] = ''
                cleaned += 1
        # 压缩题干图与答案图
        for field in ('image', 'answerImage'):
            v = q.get(field) or ''
            if v.startswith('data:image'):
                nv = compress_image(v)
                if nv != v:
                    q[field] = nv
                    compressed += 1
        ch = int(q.get('chapter') or 0)
        chapters.setdefault(ch, []).append(q)

    print('清理冗余题干图:', cleaned, '张')
    print('压缩图片:', compressed, '张')

    # 写章节文件
    for ch in sorted(chapters):
        arr = chapters[ch]
        body = 'window.__BANK_DATA_CH%s__ = ' % ch + json.dumps(arr, ensure_ascii=False) + ';\n'
        p = os.path.join(ROOT, 'bank-ch%s.js' % ch)
        io.open(p, 'w', encoding='utf-8').write(body)
        print('  bank-ch%s.js   %d 题  %.0f KB' % (ch, len(arr), os.path.getsize(p) / 1024))

    # 写索引
    idx = {
        'version': version,
        'chapters': [{'id': ch, 'count': len(chapters[ch])} for ch in sorted(chapters)]
    }
    index_body = ('window.__BANK_DATA_VERSION__ = "%s";\n' % version
                  + 'window.__BANK_INDEX__ = ' + json.dumps(idx, ensure_ascii=False) + ';\n')
    ip = os.path.join(ROOT, 'bank-index.js')
    io.open(ip, 'w', encoding='utf-8').write(index_body)
    print('  bank-index.js  %.2f KB' % (os.path.getsize(ip) / 1024))
    print('完成。请在 index.html 中把 quiz.js?v= 版本号 +1 后提交推送。')


if __name__ == '__main__':
    main()
