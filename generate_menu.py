#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
扫描 docs/ 目录下所有 .html 文件,生成 menu.js(树状索引)。
用法: python3 generate_menu.py
生成后刷新 index.html 即可看到新的菜单。
"""
import os
import json
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.join(BASE, "docs")
OUT = os.path.join(BASE, "menu.js")


def build_tree(path, rel=""):
    """递归构建目录树,返回文件夹/文件节点列表。"""
    entries = []
    for name in sorted(os.listdir(path)):
        full = os.path.join(path, name)
        rel_path = os.path.join(rel, name) if rel else name
        if os.path.isdir(full):
            children = build_tree(full, rel_path)
            if children:  # 空文件夹不显示
                entries.append({
                    "type": "folder",
                    "name": name,
                    "children": children,
                })
        elif name.lower().endswith(".html"):
            entries.append({
                "type": "file",
                "name": os.path.splitext(name)[0],
                "path": rel_path.replace(os.sep, "/"),
            })
    return entries


def count_files(nodes):
    total = 0
    for node in nodes:
        if node["type"] == "file":
            total += 1
        else:
            total += count_files(node["children"])
    return total


def main():
    if not os.path.isdir(DOCS):
        print(f"错误:找不到 {DOCS}")
        sys.exit(1)

    tree = build_tree(DOCS, "docs")
    js = "// 本文件由 generate_menu.py 自动生成,请勿手动修改\n"
    js += "window.MENU_DATA = " + json.dumps(tree, ensure_ascii=False, indent=2) + ";\n"

    with open(OUT, "w", encoding="utf-8") as f:
        f.write(js)

    print(f"已生成 {OUT}")
    print(f"共 {count_files(tree)} 个 HTML 文件")


if __name__ == "__main__":
    main()
