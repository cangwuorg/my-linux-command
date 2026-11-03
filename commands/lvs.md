lvs
===

列出 LVM 逻辑卷信息

## 补充说明

**lvs** 是 LVM2 工具集的成员，以表格形式显示逻辑卷（LV）、所属卷组（VG）、大小、属性以及快照使用率等。相比 `lvdisplay`，lvs 更适合脚本解析和快速总览。

默认输出 LV、VG、Attr、LSize、Pool、Origin、Data%、Meta% 等列；可以用 `-o` 自定义列，用 `-S` 按条件过滤。加 `--segments` 可查看底层分段与条带化信息。

执行时需要读取 LVM 元数据，普通用户通常无权限，应使用 root 或 sudo。容器内若未挂载 `/dev` 与 LVM 元数据，可能看不到宿主机卷。

### 语法

```shell
lvs [选项] [卷组/逻辑卷...]
```

### 选项

- `-a, --all`：包含内部/隐藏 LV
- `-o, --options <列>`：自定义输出列，如 `lv_name,vg_name,lv_size`
- `-S, --select <条件>`：按条件过滤，如 `lv_size>10g`
- `--segments`：显示段信息
- `--units <单位>`：指定大小单位（b/B/s/S/k/K/m/M/g/G）
- `--noheadings`：不输出表头，便于脚本处理

### 实例

```shell
# 查看所有逻辑卷
sudo lvs

# 自定义列并去掉表头
sudo lvs -o lv_name,vg_name,lv_size,lv_attr --noheadings

# 只看大于 100G 的卷
sudo lvs -S 'lv_size>100g'

# 查看快照及其使用率
sudo lvs -o lv_name,vg_name,lv_attr,lv_size,data_percent

# 查看分段与条带信息
sudo lvs --segments -o lv_name,seg_start,seg_size,stripes
```

### 参考链接

- https://man7.org/linux/man-pages/man8/lvs.8.html
