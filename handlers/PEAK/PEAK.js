// ============================================================
// Nucleus Co-op Handler for PEAK
// Game: PEAK (by Aggro Crab / Landfall Games)
// Engine: Unity
// Steam App ID: 3527290
// Multiplayer: Online co-op (up to 4 players)
// ============================================================

// --- Game Info ---
Game.ExecutableName = "PEAK.exe";
Game.GUID = "PEAK";
Game.GameName = "PEAK";
Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 4;
Game.SteamID = "3527290";

// --- File System ---
// Symlink the game folder for each instance (saves disk space vs full copy)
Game.SymlinkGame = true;
Game.SymlinkExe = false;
Game.KeepSymLinkOnExit = false;

// --- Timing ---
Game.HandlerInterval = 100;
Game.PauseBetweenStarts = 20;

// --- Focus & Window Management ---
// These keep each instance thinking it has focus (critical for Unity games)
Game.HookFocus = true;
Game.FakeFocus = true;
Game.Hook.ForceFocus = true;
Game.Hook.ForceFocusWindowName = "PEAK";
Game.Hook.FixResolution = true;
Game.Hook.FixPosition = true;

// --- Input ---
Game.SupportsKeyboard = true;
Game.Hook.XInputEnabled = true;
Game.Hook.XInputReroute = true;
Game.Hook.BlockRawInput = true;
Game.Hook.BlockMouseEvents = true;

// --- Mutex Killing ---
// Unity games typically create mutexes to prevent multiple instances
Game.KillMutexType = "Partial";
Game.KillMutexDelay = 1000;
Game.PartialMutexSearch = "UnityLock";

// --- Steam Emulation (Goldberg) ---
// Goldberg fakes Steam so each instance gets a unique Steam ID
// and they can connect to each other over LAN
Game.UseGoldberg = true;
Game.GoldbergLobbyConnect = true;
Game.GoldbergNoLocalSave = false;

// --- Environment Isolation ---
// Each instance gets its own AppData so saves/configs don't collide
Game.UseNucleusEnvironment = true;
Game.UserProfileConfigPath = "AppData\\LocalLow\\Aggro Crab\\PEAK";
Game.DocumentsSavePath = "AppData\\LocalLow\\Aggro Crab\\PEAK";

// --- Game.Play ---
// Runs once per player instance before launch
Game.Play = function () {
    var instanceFolder = Context.GetFolder(Nucleus.Folder.InstancedGameFolder);

    // Set windowed mode via command line args
    Context.StartArguments = "-screen-width " + Context.Width +
                             " -screen-height " + Context.Height +
                             " -screen-fullscreen 0" +
                             " -window-mode borderless";
};
