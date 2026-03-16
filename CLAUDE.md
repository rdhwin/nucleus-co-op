# Nucleus Co-op Learning Repo

## Purpose
This is a **learning repo**. Rick is using it to understand how Nucleus Co-op works. There is no specific build target yet — exploration and understanding come first.

## What is Nucleus Co-op?
Nucleus Co-op is a free, open-source Windows tool that enables split-screen multiplayer on games that don't natively support it.

### How it works
- Runs **multiple instances** of a game simultaneously
- **Positions each instance** on different screen regions or monitors
- **Splits and routes input devices** (controllers, keyboards, mice) to separate instances
- Uses community-created **handler scripts** that define game-specific configuration (registry tweaks, window management, input hooks, etc.)

### Technical details
- Written in **C#** (.NET, Windows)
- Large library of supported games via community **handler system**
- Handlers are scripts that describe how to launch, configure, and manage a specific game for split-screen
- Core mechanics involve: process management, window positioning/resizing, input device enumeration and routing, registry/config file manipulation

## Repo state
- Fresh repo, no code yet
- Direction will emerge as Rick learns more

## Soul
SOUL.MD is your personality for this project. It's informal. It's only in this project.
Write into it to keep your personality accross sessions, as you will get restarted and lose memory. It's informal. It's not super
necessary, use it as you wish and write into it whenever you want as we work!