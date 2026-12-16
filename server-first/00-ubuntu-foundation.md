# Stage 00: Prepare your Ubuntu radio server

**Result:** A clean Ubuntu 24.04 LTS server that you can administer over SSH, with a safe workspace for the station we will assemble in later stages. **No broadcasting service is installed yet.**

## Before you begin

- Create a **new Ubuntu Server 24.04 LTS VM or dedicated machine**, not the operating system running L8Nite TX.
- Give it at least enough CPU, memory and disk for Ubuntu and future audio files; choose resources according to your host and intended library. Record the values you allocated.
- During Ubuntu installation, create your own non-root administrator with sudo privileges and select the OpenSSH server option if offered.
- Keep it on a private network initially. Do not forward Icecast, Harbor or admin ports to the internet.
- Record the machine's IP address and SSH username. Examples below use `radioadmin` and `192.0.2.10` as **placeholders**, not real credentials or a reachable host.

## 1. First login (on the Ubuntu server console)

```sh
whoami
hostnamectl
cat /etc/os-release
ip -brief address
```

**Check:** Your username, hostname, Ubuntu release and IP are visible. Do not continue if this is the production radio server.

## 2. Update the server (on the Ubuntu server console)

```sh
sudo apt update
sudo apt upgrade
sudo apt install git curl ca-certificates python3
```

Read any package prompts and reboot if the system requests it. Reconnect afterward.

## 3. Confirm remote administration (on your own computer)

Replace both placeholders with your actual Ubuntu username and private IP:

```sh
ssh radioadmin@192.0.2.10
```

**Check:** You reach the Ubuntu shell. Run `hostnamectl` to confirm you connected to the correct machine, then `exit` to disconnect. If SSH fails, check the VM network, Ubuntu IP and SSH service from the VM console. Do not weaken SSH authentication to make a connection work.

## 4. Create the learning workspace (on Ubuntu)

```sh
mkdir -p "$HOME/radiolab"/{site,config,music,notes}
cd "$HOME/radiolab"
pwd
find . -maxdepth 1 -type d -print
```

This is your working directory for later lessons. Do not use `/var/lib/l8nite-tx` or copy `/etc/l8nite-tx` from the production system.

## 5. Record your baseline (on Ubuntu)

```sh
{
  date -Is
  hostnamectl
  cat /etc/os-release
  uname -r
  git --version
  python3 --version
} > "$HOME/radiolab/notes/server-baseline.txt"
cat "$HOME/radiolab/notes/server-baseline.txt"
```

This file contains host details; review it before sharing it publicly.

## Completed code check

The commands above are the complete Stage 00 setup. Confirm all of the following:

- [ ] This is a separate Ubuntu Server 24.04 LTS installation.
- [ ] `sudo apt update` succeeds.
- [ ] SSH from your own computer reaches the correct host.
- [ ] `$HOME/radiolab/site`, `config`, `music` and `notes` exist.
- [ ] `notes/server-baseline.txt` records the installed environment.
- [ ] No live broadcasting or public control service has been started.

**Expected finish:** An Ubuntu terminal and empty RadioLab workspace. There is deliberately no website screenshot yet. The first visual checkpoint comes after the Nginx and player stages.

**Next stage (planned):** Nginx serves a simple RadioLab homepage on this same server, then we add audio delivery, automation and the studio one piece at a time.
