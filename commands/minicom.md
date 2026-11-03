minicom
===

串口通信终端程序

## 补充说明

**minicom** 是 Linux 下常用的串口终端，类似 DOS 时代的 Telix，可用于连接路由器/交换机控制台、调试嵌入式设备、通过串口传输文件（xmodem/zmodem）。

启动时用 `-D` 指定设备、`-b` 指定波特率，`-s` 进入配置菜单设置默认参数并存盘。交互界面中 `Ctrl-A` 是命令前缀，`Ctrl-A Z` 打开帮助，`Ctrl-A X` 退出。

注意：普通用户需加入 `dialout` 组（Debian/Ubuntu）或 `uucp` 组（Arch）才能访问 `/dev/ttyUSB0`。退出前确保已保存配置，否则下次仍需重新设置。

### 语法

```shell
minicom [-s] [-D 设备] [-b 波特率] [-o] [-C 日志文件]
```

### 选项

- `-s`：进入配置菜单
- `-D <设备>`：串口设备，如 `/dev/ttyUSB0`
- `-b <波特率>`：如 115200
- `-o`：不初始化调制解调器
- `-C <文件>`：把会话记录到文件
- `-8`：8 位字符模式

### 实例

```shell
# 以 115200 连接 USB 串口
sudo minicom -D /dev/ttyUSB0 -b 115200

# 进入配置界面，保存为默认配置
sudo minicom -s

# 记录会话日志
sudo minicom -D /dev/ttyS0 -b 9600 -C console.log

# 将用户加入 dialout 组以获得权限
sudo usermod -aG dialout $USER

# 查看可用串口设备
ls -l /dev/ttyUSB* /dev/ttyACM*
```

### 参考链接

- https://salsa.debian.org/minicom-team/minicom
