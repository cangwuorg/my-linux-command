autoupdate
===

把旧的 configure.ac 宏更新为新版 Autoconf 写法

## 补充说明

`autoupdate` 属于 GNU Autoconf，用于把老项目 `configure.ac`/`configure.in` 中已过时的宏调用替换成当前版本的推荐写法，例如旧的 `AC_CHECK_HEADER` 用法或已废弃的宏名。它直接改写输入文件，运行前务必备份或确保已提交到版本库。

该命令只做机械替换，不能保证更新后的脚本仍然正确，也不会自动补齐新宏所需的参数。更新后应运行 `autoreconf -fi` 并用 `./configure` 实测，再对比 diff 逐项审查。

### 语法

```shell
autoupdate [选项] [模板文件...]
```

### 选项

- `-f, --force`：即使没有可更新内容也重写文件
- `-v, --verbose`：显示更新了哪些宏
- `-d, --debug`：输出调试信息
- `--help`、`--version`：帮助与版本信息

### 实例

```shell
# 先备份，再就地更新 configure.ac
cp configure.ac configure.ac.bak
autoupdate configure.ac

# 查看具体改动了什么
diff -u configure.ac.bak configure.ac

# 更新后重新生成构建脚本并验证
autoreconf -fi
./configure

# 确认无误后删除备份
rm configure.ac.bak
```

如果项目仍需支持很老的 Autoconf，盲目更新会破坏兼容性；此类项目应锁定工具版本，而不是直接运行 `autoupdate`。

### 参考链接

- https://www.gnu.org/software/autoconf/manual/html_node/autoupdate-Invocation.html
